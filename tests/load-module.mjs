import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import vm from 'node:vm'
import ts from 'typescript'

// Run the actual TS/TSX modules without a new test dependency or emitted files.
export function load(path, fetchMock) {
  const url = new URL(path, import.meta.url)
  const exports = {}
  const source = ts.transpileModule(readFileSync(url, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText
  vm.runInNewContext(source, {
    exports, require: createRequire(url), fetch: fetchMock,
    process: { env: {} }, console: { error() {} },
  }, { filename: url.pathname })
  return exports
}
