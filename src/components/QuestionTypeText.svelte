<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Question from './Question.svelte';

	export let question: {
		id: string;
		type: 'text' | 'email' | 'number';
		required: boolean;
		headingText: string;
		confirmText: string;
	};

	export let value: string = '';

	const dispatch = createEventDispatcher();

	const handleOptionChange = () => {
		dispatch('input');
	};
</script>

<Question questionText={question.headingText} isRequired={question.required}>
	<form
		class="flex w-full flex-col items-center gap-4"
		on:submit|preventDefault={handleOptionChange}
	>
		{#if question.type === 'text'}
			<input
				type="text"
				id={question.id}
				name={question.id}
				class="w-96 max-w-full rounded-lg border-2 border-gray-300 p-4"
				required={question.required}
				bind:value
			/>
		{:else if question.type === 'email'}
			<input
				type="email"
				id={question.id}
				name={question.id}
				class="w-96 max-w-full rounded-lg border-2 border-gray-300 p-4"
				required={question.required}
				bind:value
			/>
		{:else if question.type === 'number'}
			<input
				type="number"
				id={question.id}
				name={question.id}
				class="w-96 max-w-full rounded-lg border-2 border-gray-300 p-4"
				required={question.required}
				bind:value
			/>
		{/if}
		<input
			type="submit"
			value={question.confirmText}
			class="mx-auto mt-4 w-fit cursor-pointer rounded-lg bg-blue-500 p-4 text-white"
		/>
	</form>
</Question>
