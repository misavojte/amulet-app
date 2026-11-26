<script lang="ts">
	import Question from './Question.svelte';
	import { createEventDispatcher } from 'svelte';
	import type { IQuestionConfigInstruction } from '$lib/interfaces/IQuestion';

	export let question: IQuestionConfigInstruction;
	const dispatch = createEventDispatcher();
	const handleClick = () => {
		value = 'true';
		dispatch('input');
	};

	export let value: string;
</script>

<Question questionText={question.headingText}>
	<form class="flex flex-col gap-8">
		{#if question.paragraphs.length > 0}
			<ul class="mx-auto flex w-full max-w-screen-md flex-col gap-4 overflow-auto text-neutral-700">
				{#each question.paragraphs as paragraph}
					<li>{paragraph}</li>
				{/each}
			</ul>
		{/if}
		<input
			type="checkbox"
			id={question.id}
			name={question.id}
			required
			class="hidden"
			checked={value === 'true'}
		/>
		<button
			on:click|preventDefault={handleClick}
			class="{value === 'true'
				? 'bg-blue-500'
				: 'bg-neutral-300 hover:bg-neutral-400'} mx-auto w-fit cursor-pointer rounded-md p-4 font-bold text-white transition-colors"
			>{question.confirmText}</button
		>
	</form>
</Question>
