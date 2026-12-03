// Fails when the built Storybook CSS loses the carsickyak theme tokens or the
// @crawfordyoung/ui base layer (issue #59: misordered @import statements were
// dropped silently while `storybook build` still exited 0).
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = join('storybook-static', 'assets')
const css = readdirSync(dir)
  .filter((f) => f.endsWith('.css'))
  .map((f) => readFileSync(join(dir, f), 'utf8'))
  .join('\n')

const required = ['--background:', '--accent-subtle-foreground:']
const missing = required.filter((token) => !css.includes(token))

if (missing.length > 0) {
  process.stderr.write(`Storybook CSS is missing: ${missing.join(', ')}` + '\n')
  process.exit(1)
}
process.stdout.write('Storybook CSS defines the theme tokens.' + '\n')
