import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const projectDir = path.join(root, "printsempire");
const exportDir = path.join(projectDir, "out");
const docsDir = path.join(root, "docs");
const publishDir = path.join(docsDir, "demos", "printsempire");
const basePath = "/fantastic-websites/demos/printsempire";

execSync("npm run build", {
  cwd: projectDir,
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  stdio: "inherit",
});

if (!fs.existsSync(path.join(exportDir, "index.html"))) {
  throw new Error(`Static export was not created at ${exportDir}`);
}

function prefixRootPaths(content, extension) {
  const prefixPath = (rawPath) => {
    const absolutePath = `/${rawPath}`;
    if (absolutePath === basePath || absolutePath.startsWith(`${basePath}/`)) {
      return absolutePath;
    }
    return `${basePath}${absolutePath}`;
  };

  let rewritten = content;
  if (extension === ".html") {
    rewritten = rewritten.replace(
      /(\b(?:href|src|action|poster|xlink:href|content)\s*=\s*)(["'])\/(?!\/)([^"'<>\\\s]*)\2/gi,
      (match, attribute, quote, rawPath) =>
        `${attribute}${quote}${prefixPath(rawPath)}${quote}`,
    );
    rewritten = rewritten.replace(
      /(\b(?:srcset|data-srcset)\s*=\s*)(["'])([^"']*)\2/gi,
      (match, attribute, quote, candidates) => {
        const prefixedCandidates = candidates
          .split(",")
          .map((candidate) => {
            const [url, ...descriptor] = candidate.trim().split(/\s+/);
            const prefixedUrl =
              url && url.startsWith("/") && !url.startsWith("//")
                ? prefixPath(url.slice(1))
                : url;
            return [prefixedUrl, ...descriptor].filter(Boolean).join(" ");
          })
          .join(", ");
        return `${attribute}${quote}${prefixedCandidates}${quote}`;
      },
    );
  }

  return rewritten.replace(
    /url\((['"]?)\/(?!\/)([^)'"\s]+)\1\)/g,
    (match, quote, rawPath) =>
      `url(${quote}${prefixPath(rawPath)}${quote})`,
  );
}

function copyExport(sourceDir, destinationDir) {
  fs.mkdirSync(destinationDir, { recursive: true });

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const destinationPath = path.join(destinationDir, entry.name);

    if (entry.isDirectory()) {
      copyExport(sourcePath, destinationPath);
      continue;
    }

    const extension = path.extname(entry.name).toLowerCase();
    if ([".css", ".html"].includes(extension)) {
      fs.writeFileSync(
        destinationPath,
        prefixRootPaths(fs.readFileSync(sourcePath, "utf8"), extension),
        "utf8",
      );
    } else {
      fs.copyFileSync(sourcePath, destinationPath);
    }
  }
}

fs.mkdirSync(path.dirname(publishDir), { recursive: true });
fs.rmSync(publishDir, { recursive: true, force: true });
copyExport(exportDir, publishDir);
fs.copyFileSync(path.join(root, "index.html"), path.join(docsDir, "index.html"));

const noJekyllPath = path.join(docsDir, ".nojekyll");
if (!fs.existsSync(noJekyllPath)) {
  fs.writeFileSync(noJekyllPath, "");
}

console.log("Published Prints Empire to docs/demos/printsempire/.");
console.log("The existing docs/ content was preserved.");
