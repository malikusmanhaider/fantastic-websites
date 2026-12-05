export const HTML_PAGE_SOURCES: Record<
  string,
  { file: string; title: string }
> = {
  "/services/dtf-printing": {
    file: "printsempire-com-6.html",
    title: "DTF Printing",
  },
  "/services/screen-printing": {
    file: "printsempire-com-7.html",
    title: "Screen Printing",
  },
  "/services/embroidery": {
    file: "printsempire-com-8.html",
    title: "Embroidery",
  },
  "/services/sublimation-printing": {
    file: "printsempire-com-9.html",
    title: "Sublimation Printing",
  },
  "/services/custom-t-shirt-printing": {
    file: "printsempire-com-10.html",
    title: "Custom t-shirt printing",
  },
  "/resources/artwork-file-types": {
    file: "printsempire-com-11.html",
    title: "Artwork file types",
  },
  "/tools/artwork-preflight-checklist": {
    file: "printsempire-com-12.html",
    title: "Artwork preflight checklist",
  },
  "/brands/clothing-brand-printing": {
    file: "printsempire-com-13.html",
    title: "Printing partner for clothing brands",
  },
  "/for/corporate-offices": {
    file: "printsempire-com-15.html",
    title: "Custom apparel for corporate offices",
  },
  "/groups/university-societies": {
    file: "printsempire-com-16.html",
    title: "Group apparel for university societies",
  },
};

export const HTML_PAGE_SOURCE_ROUTES = Object.keys(HTML_PAGE_SOURCES);

export function isHtmlPageSourceRoute(path: string) {
  return path in HTML_PAGE_SOURCES;
}
