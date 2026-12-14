/**
 * Production deploy for landscapearchive.org.
 * Refuses a dirty tree or the wrong branch. Rolls back when the live smoke fails.
 *
 * node scripts/deploy-site.mjs
 * node scripts/deploy-site.mjs --rollback <deployment-id>
 */
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const branch = 'chore/org-signin-20261213'
const project = 'landscapearchive-org'
const wrangler = path.join(root, 'node_modules', 'wrangler', 'bin', 'wrangler.js')
const logPath = path.join(root, 'DEPLOY_LOG.md')

function git(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
}

function run(args, cwd = root) {
  const result = spawnSync(process.execPath, args, { cwd, stdio: 'inherit' })
  if (result.status !== 0) process.exit(result.status || 1)
}

function currentDeploymentId() {
  const output = execFileSync(process.execPath, [
    wrangler, 'pages', 'deployment', 'list', '--project-name', project
  ], { cwd: root, encoding: 'utf8' })
  const match = output.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/)
  return match ? match[0] : ''
}

function cloudflareToken() {
  if (process.env.CLOUDFLARE_API_TOKEN) return process.env.CLOUDFLARE_API_TOKEN
  const candidates = [
    path.join(os.homedir(), 'AppData', 'Roaming', 'xdg.config', '.wrangler', 'config', 'default.toml'),
    path.join(os.homedir(), '.config', '.wrangler', 'config', 'default.toml')
  ]
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue
    const match = fs.readFileSync(file, 'utf8').match(/^oauth_token\s*=\s*"([^"]+)"/m)
    if (match) return match[1]
  }
  return ''
}

async function rollbackPages(deploymentId) {
  const token = cloudflareToken()
  if (!token) {
    console.error('Rollback needs CLOUDFLARE_API_TOKEN or a Wrangler login.')
    process.exit(1)
  }
  const account = process.env.CLOUDFLARE_ACCOUNT_ID || '1abc6a37d5ea871fbb8e422d4bd79869'
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${account}/pages/projects/${project}/deployments/${deploymentId}/rollback`,
    { method: 'POST', headers: { authorization: `Bearer ${token}` } }
  )
  if (!response.ok) {
    console.error(`Rollback failed HTTP ${response.status}`)
    process.exit(1)
  }
  console.log(`Rolled back to ${deploymentId}`)
}

const rollbackOnly = process.argv[2] === '--rollback' ? process.argv[3] : ''
if (rollbackOnly) {
  await rollbackPages(rollbackOnly)
  if (!fs.existsSync(logPath)) fs.writeFileSync(logPath, '# Deploy log\n\n')
  fs.appendFileSync(logPath, `- ${new Date().toISOString()} manual rollback to ${rollbackOnly}\n`)
  process.exit(0)
}

if (git(['status', '--porcelain'])) {
  console.error('Refusing to deploy: the working tree has uncommitted changes.')
  process.exit(1)
}
const head = git(['rev-parse', '--abbrev-ref', 'HEAD'])
if (head !== branch) {
  console.error(`Refusing to deploy: ${head} is not ${branch}.`)
  process.exit(1)
}

const previous = currentDeploymentId()
const commit = git(['rev-parse', '--short', 'HEAD'])
console.log(`Current live deployment: ${previous || '(unknown)'}`)
const npm = spawnSync('npm', ['run', 'deploy'], { cwd: root, stdio: 'inherit', shell: true })
if (npm.status !== 0) process.exit(npm.status || 1)
const smoke = spawnSync(process.execPath, [path.join(root, 'scripts', 'smoke-org.mjs')], { stdio: 'inherit' })
const deployed = currentDeploymentId()
if (!fs.existsSync(logPath)) fs.writeFileSync(logPath, '# Deploy log\n\n')
if (smoke.status !== 0 && previous) {
  await rollbackPages(previous)
  fs.appendFileSync(logPath, `- ${new Date().toISOString()} ${commit} deploy ${deployed || 'unknown'} smoke failed, rollback ${previous}\n`)
  process.exit(1)
}
fs.appendFileSync(logPath, `- ${new Date().toISOString()} ${commit} live ${deployed || 'unknown'} rollback ${previous || 'none'} ${smoke.status === 0 ? 'pass' : 'smoke failed'}\n`)
console.log(`Live ${deployed}. Rollback ${previous}.`)
