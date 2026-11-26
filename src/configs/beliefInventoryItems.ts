import type { BeliefInventoryItem } from '$lib/interfaces/IBeliefInventoryService';

/**
 * Scoring key for the Illusory Beliefs Inventory (IBI; Kingdon, Egan & Rees, 2012), all 24 items.
 * Subscales: F1 magical beliefs (10 items), F2 spirituality (9), F3 internal state / thought-action
 * fusion (5). Each subscale score is the sum of item scores multiplied by their factor loadings
 * (`weight`) as reported by Kingdon et al. This weighting is specific to this app.
 */
export const beliefInventoryItems: readonly BeliefInventoryItem[] = [
	{ questionId: 'Q1IBI', subscale: 'F1', isReversed: false, weight: 0.751 },
	{ questionId: 'Q2IBI', subscale: 'F1', isReversed: false, weight: 0.7 },
	{ questionId: 'Q3IBI', subscale: 'F1', isReversed: false, weight: 0.668 },
	{ questionId: 'Q4IBI', subscale: 'F1', isReversed: false, weight: 0.606 },
	{ questionId: 'Q5IBI', subscale: 'F1', isReversed: false, weight: 0.598 },
	{ questionId: 'Q6IBI', subscale: 'F1', isReversed: false, weight: 0.584 },
	{ questionId: 'Q7IBI', subscale: 'F1', isReversed: true, weight: 0.579 },
	{ questionId: 'Q8IBI', subscale: 'F1', isReversed: true, weight: 0.554 },
	{ questionId: 'Q9IBI', subscale: 'F1', isReversed: false, weight: 0.542 },
	{ questionId: 'Q10IBI', subscale: 'F1', isReversed: false, weight: 0.502 },
	{ questionId: 'Q11IBI', subscale: 'F2', isReversed: true, weight: 0.836 },
	{ questionId: 'Q12IBI', subscale: 'F2', isReversed: false, weight: 0.799 },
	{ questionId: 'Q13IBI', subscale: 'F2', isReversed: true, weight: 0.685 },
	{ questionId: 'Q14IBI', subscale: 'F2', isReversed: false, weight: 0.677 },
	{ questionId: 'Q15IBI', subscale: 'F2', isReversed: true, weight: 0.614 },
	{ questionId: 'Q16IBI', subscale: 'F2', isReversed: false, weight: 0.564 },
	{ questionId: 'Q17IBI', subscale: 'F2', isReversed: true, weight: 0.555 },
	{ questionId: 'Q18IBI', subscale: 'F2', isReversed: false, weight: 0.5 },
	{ questionId: 'Q19IBI', subscale: 'F2', isReversed: true, weight: 0.488 },
	{ questionId: 'Q20IBI', subscale: 'F3', isReversed: false, weight: 0.819 },
	{ questionId: 'Q21IBI', subscale: 'F3', isReversed: false, weight: 0.773 },
	{ questionId: 'Q22IBI', subscale: 'F3', isReversed: false, weight: 0.449 },
	{ questionId: 'Q23IBI', subscale: 'F3', isReversed: false, weight: 0.432 },
	{ questionId: 'Q24IBI', subscale: 'F3', isReversed: false, weight: 0.378 }
];
