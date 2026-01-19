import { env } from '$env/dynamic/private'
import { createDb } from '@vector/db/client'

if (!env.DB_URL) throw new Error('DB_URL is not set')

export const db = createDb(env.DB_URL)

// Re-export schema for convenience
export * from '@vector/db/schema'
