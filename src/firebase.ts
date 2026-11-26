/**
 * Firebase access layer. Every write pushes a new record under one of the Realtime Database
 * paths below; nothing is ever updated or deleted. See README.md for the data model.
 *
 * The configuration is read from VITE_FIREBASE_* environment variables (see .env.example).
 * Firebase web configuration is not secret; access is controlled by the database rules.
 */
import { initializeApp } from 'firebase/app';
import { getDatabase, ref, push, set, get } from 'firebase/database';
import { getAuth, signInAnonymously } from 'firebase/auth';
import type { TimestampGameEntryObject } from '$lib';
import type {
	QuestionnaireScore,
	StartQuestionnaireEntryObject,
	TimestampQuestionnaireEntryObject
} from '$lib/interfaces/IQuestionAmulet';
import type {
	GameScoreEntry,
	InitialTimestampGameEntry
} from '$lib/interfaces/ITimestampGameService';

const env = import.meta.env;

if (!env.VITE_FIREBASE_DATABASE_URL) {
	throw new Error(
		'Firebase is not configured. Set the VITE_FIREBASE_* variables in .env (see .env.example) ' +
			'or, on GitHub, as repository secrets.'
	);
}

const app = initializeApp({
	apiKey: env.VITE_FIREBASE_API_KEY,
	authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
	databaseURL: env.VITE_FIREBASE_DATABASE_URL,
	projectId: env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: env.VITE_FIREBASE_APP_ID
});
const db = getDatabase(app);
const auth = getAuth(app);

export const DB_PATHS = {
	gameConfigs: 'game-configs',
	gameTimestamps: 'timestamps-game',
	gameScores: 'game-scores',
	questionnaireTimestamps: 'timestamps-questionnaire',
	questionnaireScores: 'questionnaire-scores',
	standaloneQuestionnaireTimestamps: 'standalone-timestamps-questionnaire',
	standaloneQuestionnaireScores: 'standalone-questionnaire-scores'
} as const;

/** Appends `data` as a new child of `path`. */
const append = async <T extends object>(path: string, data: T): Promise<T> => {
	try {
		await set(push(ref(db, path)), data);
		return data;
	} catch (error) {
		console.error(`Failed to write to ${path}:`, error);
		throw error;
	}
};

/** Signs the participant in anonymously and returns their Firebase user ID. */
export const getAuthAnonymousUser = async (): Promise<string> => {
	const { user } = await signInAnonymously(auth);
	return user.uid;
};

export const writeInitialTimestampGame = (data: InitialTimestampGameEntry) =>
	append(DB_PATHS.gameConfigs, data);

export const writeTimestampGame = async (data: TimestampGameEntryObject): Promise<void> => {
	await append(DB_PATHS.gameTimestamps, data);
};

export const writeGameScore = (data: GameScoreEntry) => append(DB_PATHS.gameScores, data);

/** Reads all final game scores; used to show the participant's score against everyone else's. */
export const getGameScores = async (): Promise<GameScoreEntry[]> => {
	const snapshot = await get(ref(db, DB_PATHS.gameScores));
	const value: Record<string, GameScoreEntry> | null = snapshot.val();
	return value ? Object.values(value) : [];
};

export const writeTimestampQuestionnaire = async (
	data: TimestampQuestionnaireEntryObject | StartQuestionnaireEntryObject
): Promise<void> => {
	await append(DB_PATHS.questionnaireTimestamps, data);
};

export const writeQuestionnaireScore = (score: QuestionnaireScore) =>
	append(DB_PATHS.questionnaireScores, score);

export const writeStandaloneTimestampQuestionnaire = async (
	data: TimestampQuestionnaireEntryObject | StartQuestionnaireEntryObject
): Promise<void> => {
	await append(DB_PATHS.standaloneQuestionnaireTimestamps, data);
};

export const writeStandaloneQuestionnaireScore = (score: QuestionnaireScore) =>
	append(DB_PATHS.standaloneQuestionnaireScores, score);
