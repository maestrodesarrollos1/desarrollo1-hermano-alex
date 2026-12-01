// Demo servers use the same host as the corporate preview, including on a LAN.
export const previewUrl = (port: number) => {
  const url = new URL(window.location.origin);
  url.port = String(port);
  url.pathname = "/es";
  return url.href;
};
