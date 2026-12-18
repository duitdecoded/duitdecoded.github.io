// Lets Node's test runner load the app's extensionless TypeScript imports (Vite resolves these at build time).
import { registerHooks } from 'node:module'
registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx) } catch (e) {
      if ((spec.startsWith('.') || spec.startsWith('/')) && !/\.[cm]?[jt]sx?$/.test(spec)) return next(spec + '.ts', ctx)
      throw e
    }
  },
})
