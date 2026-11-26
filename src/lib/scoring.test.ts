import { describe, expect, it } from 'vitest';
import { scoreAnswers } from './scoring';
import { scoreLikertAnswer } from './utils/likert';
import { SCALE_MAX } from './results';
import { beliefInventoryItems } from '../configs/beliefInventoryItems';
import { thinkingStyleItems } from '../configs/thinkingStyleItems';

const allItemIds = [
	...beliefInventoryItems.map((item) => item.questionId),
	...thinkingStyleItems.map((item) => item.questionId)
];
const answerAll = (value: string) => allItemIds.map((id) => ({ id, value }));

describe('scoreLikertAnswer', () => {
	it('keeps normal items unchanged', () => {
		expect([1, 2, 3, 4, 5].map((x) => scoreLikertAnswer(String(x), false))).toEqual([
			1, 2, 3, 4, 5
		]);
	});

	it('reverses reversed items onto the same 1–5 range', () => {
		expect([1, 2, 3, 4, 5].map((x) => scoreLikertAnswer(String(x), true))).toEqual([5, 4, 3, 2, 1]);
	});

	it('rejects values outside the scale', () => {
		expect(scoreLikertAnswer('0', false)).toBeNull();
		expect(scoreLikertAnswer('6', false)).toBeNull();
		expect(scoreLikertAnswer('', false)).toBeNull();
	});
});

describe('scoreAnswers', () => {
	it('gives every thinking-style subscale a 6–30 range', () => {
		const low = scoreAnswers(answerAll('1')).thinkingStyle;
		const high = scoreAnswers(answerAll('5')).thinkingStyle;
		// Reversed subscales are highest when the participant answers 1.
		expect(low.activelyOpenMindedThinking).toBe(30);
		expect(high.activelyOpenMindedThinking).toBe(6);
		expect(low.preferenceForRationalThinking).toBe(30);
		expect(high.preferenceForRationalThinking).toBe(6);
		expect(low.closeMindedThinking).toBe(6);
		expect(high.closeMindedThinking).toBe(30);
		expect(low.preferenceForIntuitiveThinking).toBe(6);
		expect(high.preferenceForIntuitiveThinking).toBe(30);
	});

	it('weights IBI items by their loadings', () => {
		const neutral = scoreAnswers(answerAll('3')).beliefInventory;
		const weightSum = (subscale: string) =>
			beliefInventoryItems
				.filter((item) => item.subscale === subscale)
				.reduce((sum, item) => sum + item.weight, 0);
		// A neutral answer scores 3 whether or not the item is reversed.
		expect(neutral.beliefInventoryF1).toBeCloseTo(3 * weightSum('F1'));
		expect(neutral.beliefInventoryF2).toBeCloseTo(3 * weightSum('F2'));
		expect(neutral.beliefInventoryF3).toBeCloseTo(3 * weightSum('F3'));
	});

	it('never exceeds the maximum used on the results page', () => {
		for (const value of ['1', '5']) {
			const { beliefInventory } = scoreAnswers(answerAll(value));
			expect(beliefInventory.beliefInventoryF1).toBeLessThanOrEqual(SCALE_MAX.ibiF1 + 1e-9);
			expect(beliefInventory.beliefInventoryF2).toBeLessThanOrEqual(SCALE_MAX.ibiF2 + 1e-9);
			expect(beliefInventory.beliefInventoryF3).toBeLessThanOrEqual(SCALE_MAX.ibiF3 + 1e-9);
		}
	});

	it('keeps answers that belong to no scale', () => {
		const { otherAnswers } = scoreAnswers([
			{ id: 'age', value: '34' },
			{ id: 'Q1TS', value: '2' }
		]);
		expect(otherAnswers).toEqual({ age: '34' });
	});
});
