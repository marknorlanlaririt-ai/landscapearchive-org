import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

const candidates = [
  path.join(homedir(), '.wrangler', 'config', 'default.toml'),
  path.join(process.env.APPDATA || '', 'xdg.config', '.wrangler', 'config', 'default.toml')
]

let token = String(process.env.CLOUDFLARE_API_TOKEN || '').trim()
if (!token) {
  for (const p of candidates) {
    try {
      const raw = readFileSync(p, 'utf8')
      const m = raw.match(/oauth_token\s*=\s*"([^"]+)"/)
      if (m) {
        token = m[1]
        console.log('auth: oauth from wrangler config')
        break
      }
    } catch {
      /* next */
    }
  }
}

if (!token) {
  console.error('No Cloudflare auth — run wrangler login in this terminal, then retry.')
  process.exit(1)
}

const skipSmokes = String(process.env.SKIP_ORG_SMOKES || '').trim() === '1'
const steps = skipSmokes
  ? [['npm', ['run', 'build']], ['npx', ['wrangler', 'pages', 'deploy', 'dist', '--project-name', 'landscapearchive-org', '--branch', 'main', '--commit-dirty=true']]]
  : [['npm', ['run', 'deploy']]]

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, CLOUDFLARE_API_TOKEN: token, SKIP_ORG_SMOKES: process.env.SKIP_ORG_SMOKES || '' }
    })
    child.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}`))))
  })
}

for (const [cmd, args] of steps) {
  await run(cmd, args)
}
