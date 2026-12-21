import { createApp } from './app'

const port = Number(process.env.API_PORT ?? 3001)

createApp().listen(port, (error) => {
  if (error) throw error
  console.log(`Express API hazır: http://localhost:${port}/api`)
})
