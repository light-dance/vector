import { Hono } from 'hono'
import { createDb } from '@vector/db/client'

const app = new Hono()

// Initialize database
const db = createDb(process.env.DB_URL!)

app.get('/', (c) => {
	return c.json({ message: 'Vector API', version: '0.0.1' })
})

app.get('/health', (c) => {
	return c.json({ status: 'ok' })
})

export default {
	port: process.env.PORT || 3001,
	fetch: app.fetch
}
