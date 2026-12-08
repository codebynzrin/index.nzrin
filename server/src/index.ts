import 'dotenv/config'

import { createApp } from './app'
import { connectDb, disconnectDb } from './db'
import { seedIfEmpty } from './seed'

const port = Number.parseInt(process.env.API_PORT ?? '4000', 10) || 4000

if (!process.env.SESSION_SECRET) {
  console.warn('[api] SESSION_SECRET verilməyib — yalnız lokal demo üçün standart sirr istifadə olunur.')
}

try {
  const uri = await connectDb()
  await seedIfEmpty()
  const app = createApp(uri)
  const server = app.listen(port, '127.0.0.1', () => {
    console.log(`[api] YELP KAMP API: http://127.0.0.1:${port}/api/health`)
  })

  const shutdown = async () => {
    server.close()
    await disconnectDb()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
} catch (error) {
  console.error('[api] Server başlaya bilmədi:', error)
  process.exit(1)
}
