import type { BeliefInventoryResult } from './IBeliefInventoryService';
import type { ITimestampQuestionService } from './IQuestion';
import type { ThinkingStyleResult } from './IThinkingStyleService';

/** Questionnaire service that also scores the answers and keeps the latest result. */
export interface ITimestampQuestionAmuletService extends ITimestampQuestionService {
	/** Score computed by the last call to saveQuestions(), or null before that. */
	lastScore: QuestionnaireScore | null;
	getScore(data: { id: string; value: string }[]): QuestionnaireScore;
}

/** Logged every time the participant answers a question. */
export interface TimestampQuestionnaireEntryObject {
	timestamp: number;
	type: 'answer';
	question: string;
	answer: string;
	userId: string;
	sessionId: string;
}

/** Logged once when the questionnaire is shown. */
export interface StartQuestionnaireEntryObject {
	timestamp: number;
	type: 'start';
	userId: string;
	sessionId: string;
}

/**
 * Final questionnaire record: subscale scores plus the raw answers to all non-scale items,
 * stored as top-level fields keyed by question ID (e.g. `age`, `QamuletEffect`).
 */
export type QuestionnaireScore = BeliefInventoryResult &
	ThinkingStyleResult & {
		userId: string;
		sessionId: string;
		timestamp: number;
		[questionId: string]: string | number;
	};
