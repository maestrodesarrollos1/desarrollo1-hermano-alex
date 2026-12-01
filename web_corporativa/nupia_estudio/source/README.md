# Web comercial de Nupia

React 18 y Vite. Servidor local: http://localhost:8084.

Para explorar la web con todos los ejemplos completos, ejecuta
`04_abrir_web_corporativa.bat` desde la raiz del repositorio. Arranca la
corporativa y las once demos del catalogo, instalando dependencias y copiando
fuentes a `%LOCALAPPDATA%/NupiaPreview/corporativa-deps` para evitar la lentitud
de las unidades compartidas. Ejecutalo de nuevo tras editar las fuentes para
actualizar la copia. `npm run dev` solo arranca la corporativa.

En desarrollo, los enlaces de ejemplos usan el host del navegador y los puertos del catalogo.
De Puno y Letra usa 8093 para evitar el Apache local en 8082. El lanzador
comprueba las rutas `/es` y rechaza puertos ocupados por servicios ajenos.
En produccion, `npm run build` empaqueta las once demos en `dist/demos/` y
reemplaza los puertos por rutas del mismo sitio. El script
`scripts/build-deployment.mjs` mantiene aislados sus estilos, adapta las rutas
de imagenes y el router al subdirectorio, y excluye PHP y datos de invitados.
La instalacion debe incluir las dependencias de las plantillas; el lanzador
corporativo prepara una instalacion compartida en la cache local.

## Paquete de publicacion

`npm run build` produce la corporativa, la coleccion, las paginas legales y las
once demos. `npm run build:corporate` compila solo la corporativa y no sirve
como paquete completo de publicacion. Se crean carpetas fisicas `plantillas/`,
paginas legales y rutas de idioma de las demos para funcionar incluso sin
reglas SPA. Se incluye `.htaccess` para hosting Apache compatible.

Sube **todo el contenido de dist a la raiz publica del dominio**, no solo
`assets/`: deben quedar `index.html`, `.htaccess`, `assets/`, `images/`,
`fonts/`, `demos/`, `plantillas/` y las paginas legales al mismo nivel.
Al actualizar, sustituye `index.html` y los assets junto con las carpetas
anteriores; despues limpia la cache del hosting/CDN y del navegador.
`assets_fixed.zip` contiene esa estructura directamente, sin carpeta `dist`
envolvente. Las demos son vistas estaticas; no se publican sus backends PHP.

## Recorrido comercial

- Entrada fotografica con propuesta explicita: webs de boda personalizadas.
- Presentacion del servicio centrada en la pareja y sus invitados.
- Coleccion de dos estilos con aperturas interactivas, lectura sin cierre automatico,
  entrada a la celebracion y opcion de repetir.
- Proceso en tres pasos basado en el documento universal y la produccion de Studio.
- Preguntas frecuentes sobre contenido, personalizacion, cambios, plazos y confirmacion.
- Consulta por correo que incorpora el diseno seleccionado y ofrece copia manual.

Las demos importan los componentes `EnvelopeIntro` de Anillo Verde y Puertas Rosa,
con contenido de ejemplo (Alma y Hugo; Clara y Leo). No son testimonios ni bodas de
clientes. Se montan en `opening.html`, dentro de un iframe que aisla sus estilos
y animaciones. Tras abrir la tarjeta, el boton de entrar muestra una bienvenida
de ejemplo: esta es una demo de apertura, no la web completa de una boda.
Vite compila esta entrada junto a la corporativa; no depende de otros localhost.
Las plantillas base no se modifican.

La identidad corporativa usa blanco papel, grafito y un acento salvia. Las
fotografias de portada y portfolio tienen un tratamiento monocromo. Los colores
propios de cada plantilla aparecen dentro de la demo, sin recolorear la marca.

## Mantenimiento

### Textos legales y preferencias

Las rutas `/aviso-legal`, `/politica-de-privacidad`, `/politica-de-cookies`
y `/condiciones-de-uso` usan `src/data/legal.ts` y `LegalPage.tsx`. El titular,
NIF/CIF, domicilio y proveedor de alojamiento quedan marcados como PENDIENTES
por indicacion del propietario. Completar y revisar estos datos, proveedores,
transferencias y textos antes de publicar comercialmente. El hosting debe
servir `index.html` para estas rutas, igual que para `/plantillas`.

`CookieConsent.tsx` guarda `nupia-consent-v1` en localStorage durante un maximo
de 180 dias. No se han instalado herramientas de analisis ni publicidad.
Aceptar y rechazar tienen la misma presentacion. `FullscreenPreview.tsx`
no crea iframes externos sin aceptacion y los retira al rechazar. El pie
permite reabrir las preferencias en todas las rutas. La retirada no puede
borrar cookies de otros dominios: se explica su eliminacion desde el navegador.
El formulario sigue preparando un mailto, sin envio ni almacenamiento propios.

Referencias consultadas el 1 de diciembre de 2026:
- AEPD, guia de cookies: https://www.aepd.es/guias/guia-cookies.pdf
- AEPD, identificacion al ejercer derechos: https://www.aepd.es/preguntas-frecuentes/1-tus-derechos/3-identificacion-con-dni/FAQ-0108-para-el-ejercicio-de-estos-derechos-es-necesario-facilitar-la-copia-del-dni
- LSSI-CE, informacion del titular: https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758

Las fotos nuevas de servicios, preguntas y contacto se alojan localmente.
`public/images/editorial/SOURCES.md` documenta las fuentes y la licencia Pexels,
que permite el uso comercial gratuito con sus restricciones. No se presentan
como imagenes de dominio publico ni como fotografias de clientes de Nupia.

La coleccion muestra primero los tres niveles, marca la seleccion y separa
prestaciones, precio y vista previa. Las miniaturas en `public/images/previews`
son capturas WebP de los ejemplos, no imagenes generadas. Si cambia un ejemplo,
actualiza su captura. `FullscreenPreview.tsx` comparte la vista de pantalla
completa entre niveles y webs publicadas, con cierre visible, Escape y retorno
del foco. `WebsiteExamples.tsx` contiene las URL de Lucia y Cesar y Adrian y
Gema; tambien ofrece abrirlas en otra pestana. `ScrollReveal.tsx` anima la
entrada de secciones respetando la preferencia de movimiento reducido.

Debajo de la descripcion del nivel, el selector de estilo ofrece las ocho
plantillas del catalogo. La vista completa combina la plantilla con la edicion
elegida mediante `modelo`, y la consulta conserva nivel y estilo. El boton
«Ver todas las colecciones» al final de la seccion enlaza a `/plantillas/`.

- Seleccion editorial: `src/data/designs.ts`.
- Preguntas: `src/components/Questions.tsx`.
- Correo de contacto: `src/components/ContactMoment.tsx`, `BrandClosing.tsx`.
- Estilos corporativos y responsive: `src/index.css`.
- Demos interactivas: `src/demo/` y `src/components/OpeningPreview.tsx`.
- Vite resuelve los datos de las aperturas a `demo-values.ts` y sus imagenes
  a las versiones WebP locales. Solo importa los dos componentes necesarios.
- Imagenes WebP: `public/images`. Se conservan los originales.

No hay backend de contacto: el visitante debe enviar el correo preparado desde
su aplicacion. No se declara un envio exitoso al abrirla. Los datos del formulario
permanecen en memoria y no se envian ni persisten desde la web.
El RSVP de las plantillas seleccionadas enlaza a un formulario configurable;
no se presenta como un sistema propio de gestion de invitados.

## Verificacion

```sh
npm run dev -- --host 127.0.0.1 --port 8084 --strictPort
npm run lint
npm run typecheck
npm run build
```

Revision responsive realizada a 375, 390, 768, 1024, 1440 y 1920 px:
sin desbordamiento horizontal; comprobados selector de diseno, vistas del
dialogo, cierre con Escape y retorno del foco, seleccion trasladada a la
consulta, preguntas, menu movil y copia del mensaje.

## Antes de publicarla

Definir el dominio publico para las URL canonicas, imagen social absoluta y
sitemap. No se ha inventado un dominio ni publicado la web.
Completar la identidad del titular y los textos legales con los datos reales
del negocio. El formulario actual no precisa credenciales; un envio directo
requerira un servicio de correo y su configuracion de servidor.

No hay precios, plazos garantizados, volumen de clientes o testimonios
inventados. Estos contenidos deben incorporarse cuando esten definidos.
