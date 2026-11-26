import type { QuestionnaireScore } from '$lib/interfaces/IQuestionAmulet';
import { LIKERT_MAX } from '$lib/utils/likert';
import { beliefInventoryItems } from '../configs/beliefInventoryItems';
import { colorPalette } from '../configs/palette';

/**
 * Results are passed to the results page in the URL so that participants can share them.
 * Query parameters:
 *   a      actively open-minded thinking
 *   b      close-minded thinking
 *   c      preference for intuitive thinking
 *   d      preference for rational thinking
 *   ibiF1  IBI subscale F1
 *   ibiF2  IBI subscale F2
 *   ibiF3  IBI subscale F3
 *   s      game score (only after the game)
 */
export type ResultScaleKey = 'a' | 'b' | 'c' | 'd' | 'ibiF1' | 'ibiF2' | 'ibiF3';

export const THINKING_STYLE_KEYS: readonly ResultScaleKey[] = ['a', 'b', 'c', 'd'];
export const BELIEF_INVENTORY_KEYS: readonly ResultScaleKey[] = ['ibiF1', 'ibiF2', 'ibiF3'];

/** Highest possible weighted score of an IBI subscale. */
const beliefInventoryMax = (subscale: 'F1' | 'F2' | 'F3') =>
	LIKERT_MAX *
	beliefInventoryItems
		.filter((item) => item.subscale === subscale)
		.reduce((sum, item) => sum + item.weight, 0);

/** Six items per thinking-style subscale. */
const THINKING_STYLE_MAX = 6 * LIKERT_MAX;

/** Highest possible raw score of each scale; displayed values are shown as % of this. */
export const SCALE_MAX: Record<ResultScaleKey, number> = {
	a: THINKING_STYLE_MAX,
	b: THINKING_STYLE_MAX,
	c: THINKING_STYLE_MAX,
	d: THINKING_STYLE_MAX,
	ibiF1: beliefInventoryMax('F1'),
	ibiF2: beliefInventoryMax('F2'),
	ibiF3: beliefInventoryMax('F3')
};

export const SCALE_COLOR: Record<ResultScaleKey, string> = colorPalette;

/** Builds the query string for the results page. */
export const createResultSearchParams = (score: QuestionnaireScore, gameScore?: number) => {
	const params = new URLSearchParams({
		a: String(score.activelyOpenMindedThinking),
		b: String(score.closeMindedThinking),
		c: String(score.preferenceForIntuitiveThinking),
		d: String(score.preferenceForRationalThinking)
	});
	if (gameScore !== undefined) params.set('s', String(gameScore));
	params.set('ibiF1', String(score.beliefInventoryF1));
	params.set('ibiF2', String(score.beliefInventoryF2));
	params.set('ibiF3', String(score.beliefInventoryF3));
	return params;
};

/**
 * Reads one scale from the query string and returns it as a percentage of its maximum.
 * @throws If the parameter is missing, not a number, or out of range.
 */
export const readScalePercent = (params: URLSearchParams, key: ResultScaleKey): number => {
	const raw = params.get(key);
	const value = raw === null ? NaN : Number.parseFloat(raw);
	// The tolerance absorbs floating-point error in the weighted IBI sums.
	if (Number.isNaN(value) || value < 0 || value > SCALE_MAX[key] + 1e-9) {
		throw new Error('Invalid score data');
	}
	return (value / SCALE_MAX[key]) * 100;
};
