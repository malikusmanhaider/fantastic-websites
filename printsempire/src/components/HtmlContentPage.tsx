import { readFileSync } from "node:fs";
import path from "node:path";
import { HTML_PAGE_SOURCES } from "@/data/htmlPageSources";
import { HtmlPageInteractions } from "@/components/HtmlPageInteractions";

export function HtmlContentPage({ path: routePath }: { path: string }) {
  const source = HTML_PAGE_SOURCES[routePath];
  if (!source) return null;

  const sourcePath = path.join(
    process.cwd(),
    "src",
    "content",
    "source-html-pages",
    source.file,
  );
  const sourceHtml = readFileSync(sourcePath, "utf8")
    .replace(
      /https?:\/\/(?:www\.)?printsempire\.com\/media\//gi,
      "/media/",
    )
    .replace(
      /https?:\/\/(?:www\.)?printsempire\.com\/_next\/static\/media\//gi,
      "/fonts/source-html/",
    );
  const head = sourceHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
  const bodyMatch = sourceHtml.match(/<body\b([^>]*)>([\s\S]*?)<\/body>/i);
  const mainMarkup = bodyMatch?.[2]
    .match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0]
    .replace(
      /<button\b(?=[^>]*class=["'][^"']*review-card__more)[^>]*>[\s\S]*?<\/button>/gi,
      "",
    );
  const styles = head
    ? [...head.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
        .map((match) => match[1])
        .join("\n")
    : "";
  const bodyClass = bodyMatch?.[1].match(/\bclass=["']([^"']*)["']/i)?.[1];

  if (!mainMarkup || !styles || !bodyClass) {
    throw new Error(`Could not extract page content and styles from ${source.file}`);
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div
        className={bodyClass}
        data-source-html-page={routePath}
        style={{ overflowX: "clip" }}
        dangerouslySetInnerHTML={{ __html: mainMarkup }}
      />
      <HtmlPageInteractions path={routePath} />
    </>
  );
}
