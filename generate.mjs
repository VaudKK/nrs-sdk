import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const ALL_SERVICES = ['organizations', 'authentication', 'notifications', 'referrals']

// Parse --service <name> flag; if absent, generate all
const serviceFlag = process.argv.indexOf('--service')
const services = serviceFlag !== -1
  ? [process.argv[serviceFlag + 1]]
  : ALL_SERVICES

for (const service of services) {
  const specPath = path.join(__dirname, 'specs', `${service}.yaml`)

  if (!existsSync(specPath)) {
    console.error(`✗ Spec not found for "${service}": ${specPath}`)
    console.error(`  Run: node sync-specs.mjs  (or copy manually from the service's docs/swagger.yaml)`)
    process.exit(1)
  }

  console.log(`→ Generating types for ${service}...`)

  const staCli = path.join(__dirname, 'node_modules', 'swagger-typescript-api', 'dist', 'cli.mjs')

  execFileSync(
    process.execPath,
    [
      staCli,
      'generate',
      '--path', specPath,
      '--output', path.join(__dirname, 'src'),
      '--name', `${service}.generated.ts`,
      '--no-client',        // types only — no HTTP client boilerplate
      '--type-prefix', capitalise(service),
    ],
    { stdio: 'inherit' },
  )

  console.log(`✓ ${service} → src/${service}.generated.ts`)
}

function capitalise(s) {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
