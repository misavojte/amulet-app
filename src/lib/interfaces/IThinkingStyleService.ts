export type ThinkingStyleSubscale =
	| 'activelyOpenMindedThinking'
	| 'closeMindedThinking'
	| 'preferenceForIntuitiveThinking'
	| 'preferenceForRationalThinking';

export interface IThinkingStyleService {
	/** Records one answer. Returns false if the item is not part of the thinking-style scale. */
	saveThinkingStyle(id: string, value: string): boolean;
	getThinkingStyle(): ThinkingStyleResult;
}

/** Scoring definition of one thinking-style item. */
export interface ThinkingStyleItem {
	questionId: string;
	subscale: ThinkingStyleSubscale;
	isReversed: boolean;
}

/** Unweighted sums per subscale. */
export type ThinkingStyleResult = Record<ThinkingStyleSubscale, number>;
