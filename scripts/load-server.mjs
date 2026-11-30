// Loads server/application-api.ts (and the conference data it imports) without a
// bundler, so the Sheets scripts can share the exact validation the site uses.
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const compile = file => ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;

export function loadServer(globals = {}) {
  const modules = {'../src/data/conferenceData': 'src/data/conferenceData.ts'};
  const require = name => {
    if (!Object.hasOwn(modules, name)) throw new Error(`Unexpected import in server code: ${name}`);
    const exports = {};
    vm.runInNewContext(`(function(exports,require){${compile(modules[name])}\n})`, {})(exports, () => ({}));
    return exports;
  };
  const exports = {};
  vm.runInNewContext(`(function(exports,require){${compile('server/application-api.ts')}\n})`, {Buffer, AbortSignal, fetch, URL, ...globals})(exports, require);
  return exports;
}
