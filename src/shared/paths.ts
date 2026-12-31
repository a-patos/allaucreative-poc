export const BASE: string = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "") + "/";

export function mediaUrl(id: string): string {
  const clean = id.replace(/^https?:\/\/static\.wixstatic\.com\/media\//, "").split("/")[0];
  const prefixed = clean.startsWith("1ee9cf_") ? clean : "1ee9cf_" + clean;
  return BASE + "media/" + prefixed;
}

export function routeUrl(href: string): string {
  if (!href) return BASE;
  if (/^(https?:|mailto:|tel:|#)/i.test(href)) return href;
  if (href === "/") return BASE;
  const [rawPath, hash] = href.split("#");
  const clean = rawPath.replace(/^\/+|\/+$/g, "");
  const basePath = clean ? BASE + clean + "/" : BASE;
  return hash ? basePath + "#" + hash : basePath;
}

export function normalizeRoute(pathname: string): string {
  const baseNoSlash = BASE.replace(/\/+$/, "");
  let p = pathname || "/";
  if (baseNoSlash && (p === baseNoSlash || p.startsWith(baseNoSlash + "/"))) {
    p = p.slice(baseNoSlash.length) || "/";
  }
  return p.replace(/\/+$/, "") || "/";
}
