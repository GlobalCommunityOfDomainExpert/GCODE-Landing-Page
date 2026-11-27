import type { Metadata } from "next";

/** Page metadata with matching Open Graph tags. `path` is the route, e.g. "/about-events". */
export function pageMeta(title: string, description: string, path: string, image = "/assets/img/hero.jpg"): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | GCODE`, description, url: path, siteName: "GCODE", type: "website", images: [image] },
  };
}
