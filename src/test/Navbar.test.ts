import { spawnSync } from "child_process";
import { pathToFileURL } from "url";
import path from "path";

const loaderPath = path.resolve(process.cwd(), "src/test/tsx-loader.mjs");
const loaderUrl = pathToFileURL(loaderPath).href;
const testFile = path.resolve(process.cwd(), "src/test/Navbar.test.tsx");

const result = spawnSync(
  process.execPath,
  ["--no-warnings", "--loader", loaderUrl, testFile],
  { stdio: "inherit", env: process.env }
);

process.exit(result.status ?? 0);
