import { build } from "vite";
import { readFile, writeFile, mkdir, cp, readdir } from "node:fs/promises";
import { resolve, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const corporate = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repository = resolve(corporate, "../../..");
const output = resolve(corporate, "dist");
const catalog = JSON.parse(await readFile(resolve(repository, "config/plantillas.json"), "utf8"));
const targets = JSON.parse(await readFile(resolve(corporate, "src/data/demoTargets.json"), "utf8"));
const legal = ["plantillas", "aviso-legal", "politica-de-privacidad", "politica-de-cookies", "condiciones-de-uso"];

process.chdir(corporate);
await build({ root: corporate, configFile: resolve(corporate, "vite.config.ts") });
const corporateHtml = await readFile(resolve(output, "index.html"), "utf8");
// Physical entry points also work on static hosting without rewrite support.
for (const page of legal) {
  await mkdir(resolve(output, page), { recursive: true });
  await writeFile(resolve(output, page, "index.html"), corporateHtml);
}

const staticTypes = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg", ".ico", ".woff", ".woff2", ".ttf", ".otf", ".mp3", ".wav", ".mp4", ".webm", ".css"]);
async function copyStatic(source, destination) {
  await mkdir(destination, { recursive: true });
  for (const entry of await readdir(source, { withFileTypes: true })) {
    // Never ship template PHP backends, moderation tools or stored guest data.
    if (entry.name.startsWith(".") || ["api", "es", "_messages", "_private"].includes(entry.name)) continue;
    const from = resolve(source, entry.name);
    const to = resolve(destination, entry.name);
    if (entry.isDirectory()) await copyStatic(from, to);
    else if (staticTypes.has(extname(entry.name).toLowerCase())) await cp(from, to);
  }
}

for (const template of catalog.templates) {
  const slug = targets[String(template.port)];
  if (!slug) throw new Error(`Missing deployment target for ${template.id}`);
  const source = resolve(repository, template.path);
  const base = `/demos/${slug}/`;
  const destination = resolve(output, "demos", slug);
  const rebaseAssets = code => code
    // Empty template gallery slots use the bundled neutral placeholder.
    .replace(/\/couple-gallery\/photo-\d+\.jpg/g, "/placeholder.svg")
    .replace(/(["'`(])\/(images|fonts|audio|music|sounds|videos|couple-gallery)\//g, `$1${base}$2/`)
    .replace(/(["'`(])\/([^/"'`)\s]+\.(?:webp|png|jpe?g|svg|ico|mp3|woff2?))/g, `$1${base}$2`);
  process.chdir(source);
  console.log(`\nBuilding hosted demo: ${slug}`);
  await build({
    root: source,
    configFile: resolve(source, "vite.config.ts"),
    base,
    plugins: [{
      name: "nupia-hosted-demo",
      enforce: "pre",
      transformIndexHtml: rebaseAssets,
      transform(code, id) {
        if (!id.replaceAll("\\", "/").startsWith(source.replaceAll("\\", "/") + "/src/")) return;
        let transformed = rebaseAssets(code);
        if (id.replaceAll("\\", "/").endsWith("/App.tsx")) {
          transformed = transformed.replace(/<BrowserRouter>/g, `<BrowserRouter basename="${base.slice(0, -1)}">`);
        }
        return transformed;
      },
    }],
    build: { outDir: destination, emptyOutDir: true, copyPublicDir: false },
  });
  await copyStatic(resolve(source, "public"), destination);
  const html = await readFile(resolve(destination, "index.html"), "utf8");
  for (const route of ["es", "val", "eng", "ru", "es/juego", "es/moderacion"]) {
    await mkdir(resolve(destination, route), { recursive: true });
    await writeFile(resolve(destination, route, "index.html"), html);
  }
  await writeFile(resolve(destination, ".htaccess"), `DirectoryIndex index.html\n<IfModule mod_rewrite.c>\nRewriteEngine On\nRewriteBase ${base}\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^ index.html [L]\n</IfModule>\n`);
}
console.log(`\nDeployment ready: ${output}\nUpload its contents to the domain document root, including .htaccess, assets, demos and page folders.`);
