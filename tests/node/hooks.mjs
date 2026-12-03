import { pathToFileURL } from 'node:url';
const stubs = {
  electron: pathToFileURL('/workspace/mindtrace-portfolio-work/_deps/assistant-desktop/node_modules/electron/index.js').href,
};
export async function resolve(specifier, context, nextResolve) {
  if (stubs[specifier]) return { shortCircuit: true, url: stubs[specifier], format: 'commonjs' };
  if (specifier.startsWith('.') && !/\.[cm]?[jt]sx?$/.test(specifier) && !specifier.endsWith('.json')) {
    try { return await nextResolve(specifier + '.ts', context); }
    catch { return nextResolve(specifier + '.tsx', context); }
  }
  return nextResolve(specifier, context);
}
