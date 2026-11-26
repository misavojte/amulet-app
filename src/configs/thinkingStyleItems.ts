import type { ThinkingStyleItem } from '$lib/interfaces/IThinkingStyleService';

/**
 * Scoring key for the Comprehensive Thinking Styles Questionnaire (CTSQ; Newton, Feeney &
 * Pennycook, 2024), items Q1TS–Q24TS: four subscales of six items each. Each subscale score is the
 * unweighted sum of its item scores (range 6–30). `preferenceForRationalThinking` is the CTSQ's
 * "preference for effortful thinking".
 */
export const thinkingStyleItems: readonly ThinkingStyleItem[] = [
	{ questionId: 'Q1TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q2TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q3TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q4TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q5TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q6TS', subscale: 'activelyOpenMindedThinking', isReversed: true },
	{ questionId: 'Q7TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q8TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q9TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q10TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q11TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q12TS', subscale: 'closeMindedThinking', isReversed: false },
	{ questionId: 'Q13TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q14TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q15TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q16TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q17TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q18TS', subscale: 'preferenceForIntuitiveThinking', isReversed: false },
	{ questionId: 'Q19TS', subscale: 'preferenceForRationalThinking', isReversed: true },
	{ questionId: 'Q20TS', subscale: 'preferenceForRationalThinking', isReversed: true },
	{ questionId: 'Q21TS', subscale: 'preferenceForRationalThinking', isReversed: true },
	{ questionId: 'Q22TS', subscale: 'preferenceForRationalThinking', isReversed: true },
	{ questionId: 'Q23TS', subscale: 'preferenceForRationalThinking', isReversed: true },
	{ questionId: 'Q24TS', subscale: 'preferenceForRationalThinking', isReversed: true }
];
