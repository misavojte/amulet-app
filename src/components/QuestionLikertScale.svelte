<script lang="ts">
	import type { IQuestionConfigLikert } from '$lib/interfaces/IQuestion';
	import { createEventDispatcher } from 'svelte';
	import Question from './Question.svelte';

	export let question: IQuestionConfigLikert;

	export let value: string = '';

	const dispatch = createEventDispatcher();

	const handleOptionChange = () => {
		dispatch('input', value);
	};

	$: labelContainerMaxWidth = question.options.length * 4 + 4 + 'rem'; /* 4rem */
</script>

<Question questionText={question.headingText}>
	<div class="flex w-full flex-col justify-center">
		<ul class="relative mx-auto flex w-fit justify-center gap-2">
			{#each question.options as option}
				<li class="aspect-square h-16 w-16 shrink">
					<input
						type="radio"
						id={question.id + '_' + option}
						name={question.id + '_' + option}
						value={option}
						class="peer hidden"
						required={question.required}
						bind:group={value}
						on:change={handleOptionChange}
					/>
					<label
						for={question.id + '_' + option}
						class="peer mb-4 flex w-full cursor-pointer select-none items-center justify-center rounded-lg border-2 border-gray-300 p-4 {value ===
						option
							? 'bg-blue-500 text-white'
							: 'bg-white hover:bg-neutral-100'} text-xl"
					>
						{option}
					</label>
				</li>
			{/each}
			<div
				class="text-md absolute -bottom-14 mx-auto flex w-full justify-between gap-4 font-thin text-neutral-500"
				style="max-width: {labelContainerMaxWidth};"
			>
				<div class="min-w-min text-wrap text-left leading-none xl:text-lg xl:leading-none">
					{question.label.min}
				</div>
				{#if question.options.length > 3}
					<div class="min-w-min text-wrap text-center leading-none xl:text-lg xl:leading-none">
						{question.label.avg}
					</div>
				{/if}
				<div class="min-w-min text-wrap text-right leading-none xl:text-lg xl:leading-none">
					{question.label.max}
				</div>
			</div>
		</ul>
	</div>
</Question>
