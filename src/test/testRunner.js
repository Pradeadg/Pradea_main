const ts = require("typescript");
const fs = require("fs");
const path = require("path");
const Module = require("module");

const register = (ext, jsx) => {
  require.extensions[ext] = (m, filename) => {
    const src = fs.readFileSync(filename, "utf8");
    const out = ts.transpileModule(src, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
        jsx: jsx ? ts.JsxEmit.ReactJSX : undefined,
      },
      fileName: filename,
    });
    m._compile(out.outputText, filename);
  };
};

register(".ts", false);
register(".tsx", true);

const origResolve = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain) {
  if (request.startsWith("@/")) {
    request = path.resolve(process.cwd(), "src", request.slice(2));
  }
  return origResolve.call(this, request, parent, isMain);
};

const file = process.argv[2];
if (file) {
  require(path.resolve(process.cwd(), file));
}
