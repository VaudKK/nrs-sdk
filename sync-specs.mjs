/**
 * Copies swagger.yaml from each microservice's docs/ folder into specs/.
 * Run this after regenerating swagger in any Go service (swag init).
 *
 * Usage:  node sync-specs.mjs
 *         node sync-specs.mjs --service organizations
 */
import { copyFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const NRS_ROOT = path.resolve(__dirname, '..')

const SERVICE_MAP = {
  organizations: 'ms-organizations',
  authentication: 'ms-authentication',
  notifications: 'ms-notifications',
  referrals:     'ms-referrals',
}

const serviceFlag = process.argv.indexOf('--service')
const targets = serviceFlag !== -1
  ? { [process.argv[serviceFlag + 1]]: SERVICE_MAP[process.argv[serviceFlag + 1]] }
  : SERVICE_MAP

for (const [name, folder] of Object.entries(targets)) {
  if (!folder) {
    console.error(`✗ Unknown service: "${name}". Valid: ${Object.keys(SERVICE_MAP).join(', ')}`)
    process.exit(1)
  }

  const src  = path.join(NRS_ROOT, folder, 'docs', 'swagger.yaml')
  const dest = path.join(__dirname, 'specs', `${name}.yaml`)

  if (!existsSync(src)) {
    console.error(`✗ Source spec not found: ${src}`)
    console.error(`  Make sure you ran "swag init" inside ${folder} first.`)
    process.exit(1)
  }

  copyFileSync(src, dest)
  console.log(`✓ Synced ${folder}/docs/swagger.yaml → specs/${name}.yaml`)
}
