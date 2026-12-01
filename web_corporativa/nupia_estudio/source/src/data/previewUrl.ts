import demoTargets from "./demoTargets.json";

// Published demos are bundled on this site; development keeps separate Vite servers.
export const previewUrl = (port: number) => {
  const demo = demoTargets[String(port) as keyof typeof demoTargets];
  if (!demo) throw new Error(`Unknown demo port: ${port}`);
  if (import.meta.env.PROD) return `/demos/${demo}/es/`;
  const url = new URL(window.location.origin);
  url.port = String(port);
  url.pathname = "/es";
  return url.href;
};
