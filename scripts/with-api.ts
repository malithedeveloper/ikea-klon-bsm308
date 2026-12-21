// Express API'yi baslatip verilen komutu calistirir: tsx scripts/with-api.ts nuxt build
// API zaten aciksa (npm run api) ikinci kez baslatmaz.
import { spawn } from 'node:child_process'
import { createApp } from '../server-api/app'

const port = Number(process.env.API_PORT ?? 3001)
const [command, ...args] = process.argv.slice(2)
if (!command) throw new Error('Çalıştırılacak komut verilmedi.')

const running = await fetch(`http://localhost:${port}/api/health`)
  .then((response) => response.ok)
  .catch(() => false)

if (!running) {
  await new Promise<void>((resolve, reject) => {
    createApp().listen(port, (error) => (error ? reject(error) : resolve()))
  })
  console.log(`Express API hazır: http://localhost:${port}/api`)
}

const child = spawn(command, args, { stdio: 'inherit', shell: process.platform === 'win32' })
child.on('exit', (code) => process.exit(code ?? 1))
