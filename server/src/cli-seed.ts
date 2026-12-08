import 'dotenv/config'

import { connectDb, disconnectDb } from './db'
import { seedAll } from './seed'

const reset = process.argv.includes('--reset')

try {
  await connectDb()
  const counts = await seedAll({ reset })
  console.log('[seed] hazırdır:', counts)
  await disconnectDb()
} catch (error) {
  console.error('[seed] alınmadı:', error)
  await disconnectDb()
  process.exit(1)
}
