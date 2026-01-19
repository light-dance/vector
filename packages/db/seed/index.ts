import { createDb } from '../src/client'
import { seedInventory } from './inventory'

if (!process.env.DB_URL) throw new Error('DB_URL is not set')

const db = createDb(process.env.DB_URL)

// Start Seeding Database
export async function seed() {
	console.log('Seeding database')

	try {
		await seedInventory(db)
		console.log('✅ Database seeded successfully')
	} catch (error) {
		console.error('❌ Error seeding database:', error)
		throw error
	}
}

// Run seeds if called directly
if (import.meta.main) {
	seed()
		.then(() => process.exit(0))
		.catch((error) => {
			console.error(error)
			process.exit(1)
		})
}
