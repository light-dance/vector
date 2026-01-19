// Re-export auth schema from shared db package
export {
	user,
	session,
	key,
	challenge,
	type User,
	type NewUser,
	type Session,
	type NewSession,
	type Key,
	type NewKey,
	type Challenge,
	type NewChallenge,
	type ChallengeType
} from '@vector/db/schema'
