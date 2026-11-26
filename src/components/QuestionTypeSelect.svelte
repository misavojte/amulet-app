<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import Question from './Question.svelte';
	import type { IQuestionConfigSelect } from '$lib/interfaces/IQuestion';

	export let question: IQuestionConfigSelect;
	export let value: string = '';

	const dispatch = createEventDispatcher();

	const handleOptionChange = () => {
		dispatch('input');
	};
</script>

<Question questionText={question.headingText} isRequired={question.required}>
	<ul class="flex flex-col">
		{#each question.options as option}
			<li>
				<input
					type="radio"
					id={'option-' + option.id}
					name={question.id}
					value={option.id.toString()}
					class="peer hidden"
					required
					bind:group={value}
					on:change={handleOptionChange}
					on:click|stopPropagation
				/>
				<label
					for={'option-' + option.id}
					class="peer mb-1 block w-96 cursor-pointer select-none rounded-lg border-2 border-gray-300 p-4 font-semibold {value ===
					option.id.toString()
						? 'bg-blue-500 text-white'
						: 'bg-white text-gray-600 hover:bg-gray-100'} 2xl:text-lg"
				>
					{option.label}
				</label>
			</li>
		{/each}
	</ul>
</Question>
