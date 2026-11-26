import { writable } from 'svelte/store';
import type { Writable } from 'svelte/store';
import type { UserState } from '$lib';

export interface UserStateStore extends Writable<UserState> {
	reset: () => void;
	updateState: (updates: Partial<UserState>) => void;
}

/** Holds the anonymous Firebase user ID and the ID of the current session. */
export const createUserState = (): UserStateStore => {
	const store = writable<UserState>({ userId: null, sessionId: null });
	return {
		...store,
		reset: () => store.set({ userId: null, sessionId: null }),
		updateState: (updates) => store.update((state) => ({ ...state, ...updates }))
	};
};
