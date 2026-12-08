import mongoose from 'mongoose'

/**
 * Connects Mongoose to MongoDB.
 *
 * Set MONGODB_URI for a normal MongoDB server. For a machine without MongoDB
 * installed, set USE_MEMORY_DB=1 and the API starts a real mongod process in
 * memory (mongodb-memory-server); data lives only while the API runs.
 */
let memoryServer: { getUri: (name?: string) => string; stop: () => Promise<boolean> } | null = null

export async function connectDb() {
  mongoose.set('toJSON', {
    versionKey: false,
    transform: (_doc, ret: Record<string, unknown>) => {
      if (ret._id) {
        ret.id = String(ret._id)
        delete ret._id
      }
      delete ret.passwordHash
      return ret
    },
  })

  let uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/yelpkamp'

  if (process.env.USE_MEMORY_DB === '1') {
    const { MongoMemoryServer } = await import('mongodb-memory-server')
    memoryServer = await MongoMemoryServer.create({ instance: { dbName: 'yelpkamp' } })
    uri = memoryServer.getUri('yelpkamp')
    console.log('[db] in-memory MongoDB basladildi')
  }

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 })
  console.log(`[db] MongoDB hazirdir: ${mongoose.connection.name}`)
  return uri
}

export async function disconnectDb() {
  await mongoose.disconnect()
  if (memoryServer) await memoryServer.stop()
}
