/** Lowest and highest answer on the 5-point Likert scale used by all questionnaire items. */
export const LIKERT_MIN = 1;
export const LIKERT_MAX = 5;

/**
 * Parses a Likert answer and applies reverse scoring when required.
 * A reversed item maps 1 -> 5, 2 -> 4, ..., 5 -> 1.
 *
 * @returns The scored value, or null if the answer is not an integer within the scale.
 */
export const scoreLikertAnswer = (value: string, isReversed: boolean): number | null => {
	const answer = Number.parseInt(value, 10);
	if (Number.isNaN(answer) || answer < LIKERT_MIN || answer > LIKERT_MAX) {
		return null;
	}
	return isReversed ? LIKERT_MIN + LIKERT_MAX - answer : answer;
};
