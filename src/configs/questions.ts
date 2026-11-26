import type { IQuestionDefinition } from '$lib/interfaces/IQuestion';

/**
 * Question definitions. Question and option texts are in src/locales/*.json under
 * `questions.<id>`. Scoring keys are in beliefInventoryItems.ts and thinkingStyleItems.ts.
 */

const FIVE_POINTS = ['1', '2', '3', '4', '5'] as const;

const likert = (id: string): IQuestionDefinition => ({
	id,
	type: 'likert',
	options: FIVE_POINTS,
	required: true
});

const select = (id: string, options: readonly string[]): IQuestionDefinition => ({
	id,
	type: 'select',
	options,
	required: true
});

const numbered = (count: number, suffix: string) =>
	Array.from({ length: count }, (_, i) => likert(`Q${i + 1}${suffix}`));

/** Illusory Beliefs Inventory (Q1IBI–Q24IBI) followed by thinking style (Q1TS–Q24TS). */
export const questions: IQuestionDefinition[] = [...numbered(24, 'IBI'), ...numbered(24, 'TS')];

/** Evaluation of the game, asked right after it. */
export const gameQuestions: IQuestionDefinition[] = [
	select('QamuletEffect', FIVE_POINTS),
	select('QstrategyEffect', FIVE_POINTS),
	select('QchanceEffect', FIVE_POINTS),
	select('QlikeExperience', FIVE_POINTS),
	select('QfrustrationLevel', FIVE_POINTS)
];

/** Demographics, asked last. */
export const demoQuestions: IQuestionDefinition[] = [
	{ id: 'age', type: 'number', required: true },
	select('gender', ['F', 'M', 'O', 'N']),
	{ id: 'email', type: 'email', required: false }
];

/** Short questionnaire for /mock/questionnaire. */
export const mockQuestions: IQuestionDefinition[] = [
	{ id: 'email', type: 'email', required: false },
	select('gender', ['F', 'M', 'O', 'N']),
	{ id: 'age', type: 'number', required: true },
	likert('Q1IBI'),
	likert('Q2IBI'),
	likert('Q1TS')
];
