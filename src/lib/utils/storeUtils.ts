import type { Writable } from 'svelte/store';

/** Shallow-merges `updates` into the store value. */
export const updateState = <T>(store: Writable<T>, updates: Partial<T>) => {
	store.update((current) => ({ ...current, ...updates }));
};
