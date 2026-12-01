import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/servicios", "/soluciones", "/proyectos", "/metodo", "/contacto"];
  return routes.map((route) => ({ url: `https://aureon.mx${route}`, lastModified: new Date() }));
}
