import { spawn } from 'node:child_process'
import { cpSync, mkdirSync, readdirSync, rmSync, watch } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'shared')
const target = join(process.cwd(), 'src', 'shared')

function sync() {
  rmSync(target, { recursive: true, force: true })
  mkdirSync(target, { recursive: true })
  for (const entry of readdirSync(source, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      cpSync(join(source, entry.name), join(target, entry.name), { recursive: true })
    }
  }
}

const args = process.argv.slice(2)
const separator = args.indexOf('--')
const watching = args[0] === '--watch'
const command = separator === -1 ? '' : args.slice(separator + 1).join(' ')

sync()

if (watching && command) {
  let timer
  const watcher = watch(source, { recursive: true }, () => {
    clearTimeout(timer)
    timer = setTimeout(sync, 100)
  })
  const child = spawn(command, { stdio: 'inherit', shell: true })
  child.on('exit', (code) => {
    watcher.close()
    process.exit(code ?? 0)
  })
}
