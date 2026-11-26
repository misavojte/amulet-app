export type BeliefInventorySubscale = 'F1' | 'F2' | 'F3';

export interface IBeliefInventoryService {
	/** Records one answer. Returns false if the item is not part of the inventory. */
	saveBeliefInventory(id: string, value: string): boolean;
	getBeliefInventory(): BeliefInventoryResult;
}

/** Scoring definition of one Illusory Beliefs Inventory (IBI) item. */
export interface BeliefInventoryItem {
	questionId: string;
	isReversed: boolean;
	subscale: BeliefInventorySubscale;
	/** Factor loading; the item score is multiplied by it. */
	weight: number;
}

/** Weighted sums per subscale. */
export interface BeliefInventoryResult {
	beliefInventoryF1: number;
	beliefInventoryF2: number;
	beliefInventoryF3: number;
}
