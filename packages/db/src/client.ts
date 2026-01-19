import { SQL } from 'bun'
import { drizzle } from 'drizzle-orm/bun-sql'

import * as schema from './schema'
import { relations } from './schema/relations'

export function createDb(url: string) {
	const client = new SQL(url)
	return drizzle({ client, schema, relations })
}

export type Database = ReturnType<typeof createDb>
