import { readFileSync, existsSync } from "fs";
import { fileURLToPath, pathToFileURL } from "url";
import path from "path";
import { transform } from "sucrase";

const SRC_DIR = path.resolve(process.cwd(), "src");

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    const relativePath = specifier.slice(2);
    let targetPath = path.join(SRC_DIR, relativePath);
    
    // Check extensions
    const extensions = ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx", "/index.js"];
    for (const ext of extensions) {
      const candidate = targetPath + ext;
      if (existsSync(candidate)) {
        return {
          shortCircuit: true,
          url: pathToFileURL(candidate).href,
        };
      }
    }
  }

  // Also resolve relative paths without extension
  if (specifier.startsWith("./") || specifier.startsWith("../")) {
    const parentURL = context.parentURL ? new URL(context.parentURL) : null;
    if (parentURL && parentURL.protocol === "file:") {
      const parentDir = path.dirname(fileURLToPath(parentURL));
      const targetPath = path.resolve(parentDir, specifier);
      const extensions = ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx"];
      for (const ext of extensions) {
        const candidate = targetPath + ext;
        if (existsSync(candidate)) {
          return {
            shortCircuit: true,
            url: pathToFileURL(candidate).href,
          };
        }
      }
    }
  }

  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.endsWith(".tsx") || url.endsWith(".jsx") || url.endsWith(".ts")) {
    const filePath = fileURLToPath(url);
    const raw = readFileSync(filePath, "utf-8");
    const { code } = transform(raw, {
      transforms: ["jsx", "typescript"],
      jsxRuntime: "automatic",
    });
    return {
      format: "module",
      shortCircuit: true,
      source: code,
    };
  }
  return nextLoad(url, context);
}
