// Fails when the built Storybook CSS loses the carsickyak theme or the
// @crawfordyoung/ui base layer (issue #59: misordered @import statements were
// dropped silently while `storybook build` still exited 0). The token names
// exist in both library files, so each check keys on something only one emits.
import { readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dir = fileURLToPath(new URL('../storybook-static/assets/', import.meta.url))

let files
try {
  files = readdirSync(dir).filter((f) => f.endsWith('.css'))
} catch {
  process.stderr.write(`Storybook build output not found at ${dir}; run the build first.\n`)
  process.exit(1)
}
const css = files.map((f) => readFileSync(dir + f, 'utf8')).join('\n')

const required = {
  'carsickyak theme (.theme-carsickyak scope)': '.theme-carsickyak{',
  'ui base layer (border-color:rgb(var(--border)))': 'border-color:rgb(var(--border))}',
}
const missing = Object.keys(required).filter((name) => !css.includes(required[name]))

if (missing.length > 0) {
  process.stderr.write(`Storybook CSS is missing: ${missing.join('; ')}\n`)
  process.exit(1)
}
process.stdout.write('Storybook CSS has the carsickyak theme and the ui base layer.\n')
