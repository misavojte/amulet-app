<!--
	Shows questions one at a time. The participant moves on by answering; required questions
	cannot be skipped with the Next button.
-->
<script lang="ts">
	import { writable } from 'svelte/store';
	import { fade, fly } from 'svelte/transition';
	import { createEventDispatcher, onMount } from 'svelte';
	import type { IQuestionBattery, IQuestionResponse } from '$lib/interfaces/IQuestion';
	import LayoutProgress from './LayoutProgress.svelte';
	import QuestionTypeText from './QuestionTypeText.svelte';
	import QuestionTypeInstruction from './QuestionTypeInstruction.svelte';
	import { _ } from 'svelte-i18n';
	import QuestionTypeSelect from './QuestionTypeSelect.svelte';
	import QuestionLikertScale from './QuestionLikertScale.svelte';

	export let questions: IQuestionBattery;
	export let showProgress: boolean = true;
	export let showSkip: boolean = true;

	const progressStore = writable(0);
	const dispatch = createEventDispatcher<{
		questionnaireDone: IQuestionResponse[];
		questionnaireStart: IQuestionResponse[];
		questionnaireAnswer: IQuestionResponse;
		questionnairePreliminaryEnd: IQuestionResponse[];
	}>();

	$: questionSingleArray = questions[$progressStore] ? [questions[$progressStore]] : [];

	const handleOnInput = () => {
		dispatch('questionnaireAnswer', questionValues[$progressStore]);

		const currentQuestion = questions[$progressStore];
		const currentAnswer = questionValues[$progressStore].value;

		// Check for preliminary end condition
		if (
			currentQuestion.preliminaryEndAnswer &&
			currentAnswer === currentQuestion.preliminaryEndAnswer
		) {
			dispatch('questionnairePreliminaryEnd', questionValues);
			return; // Stop further progression
		}

		// If no more questions, dispatch the questionnaireDone event
		if ($progressStore === questions.length - 1) {
			dispatch('questionnaireDone', questionValues);
			return;
		}

		// Proceed to the next question
		lastChangeDirection = 1;
		progressStore.update((value) => value + 1);
	};

	const handleGoBack = () => {
		lastChangeDirection = -1;
		progressStore.update((value) => value - 1);
	};

	// Direction of the slide animation: 1 forward, -1 back.
	let lastChangeDirection = 1;

	const questionValues = questions.map((question) => {
		return {
			id: question.id,
			value: '',
			required: question.required
		};
	});

	const inAnimationXValue = () => {
		return 100 * lastChangeDirection;
	};

	const outAnimationXValue = () => {
		return -100 * lastChangeDirection;
	};

	const shouldSkipBeDisabledFn = () => {
		if (!questionValues[$progressStore].required) return false;
		return questionValues[$progressStore].value === '';
	};

	let shouldSkipBeDisabled = true;

	progressStore.subscribe(() => {
		shouldSkipBeDisabled = shouldSkipBeDisabledFn();
	});

	onMount(() => {
		shouldSkipBeDisabled = shouldSkipBeDisabledFn();
		dispatch('questionnaireStart', questionValues);
	});
</script>

<div class="battery-layout flex h-full w-full flex-col gap-8 px-2">
	<div class="row-span-2 flex h-8 w-full flex-col items-center justify-center">
		{#if showProgress}
			<div class="flex w-full items-center justify-center" transition:fade>
				<LayoutProgress currentValue={$progressStore} maxValue={questions.length} />
			</div>
		{/if}
	</div>
	<div class="relative grid grow grid-cols-1 grid-rows-1 items-center justify-center">
		{#each questionSingleArray as question (question.id)}
			<div
				in:fly={{ delay: 500, x: inAnimationXValue() }}
				out:fly={{ delay: 150, x: outAnimationXValue() }}
				class="left-0 top-0 col-start-1 col-end-2 row-start-1 row-end-2 h-full w-full overflow-auto"
			>
				{#if question.type === 'text' || question.type === 'email' || question.type === 'number'}
					<QuestionTypeText
						{question}
						on:input={handleOnInput}
						bind:value={questionValues[$progressStore].value}
					/>
				{:else if question.type === 'instruction'}
					<QuestionTypeInstruction
						{question}
						on:input={handleOnInput}
						bind:value={questionValues[$progressStore].value}
					/>
				{:else if question.type === 'select'}
					<QuestionTypeSelect
						{question}
						on:input={handleOnInput}
						bind:value={questionValues[$progressStore].value}
					/>
				{:else if question.type === 'likert'}
					<QuestionLikertScale
						{question}
						on:input={handleOnInput}
						bind:value={questionValues[$progressStore].value}
					/>
				{/if}
			</div>
		{/each}
	</div>
	<div class="h-8">
		{#if showSkip}
			<div class="flex items-center justify-center gap-4" transition:fade>
				<button
					class="border-0 text-sm text-neutral-700 transition-colors disabled:cursor-not-allowed disabled:text-neutral-300"
					on:click={handleGoBack}
					disabled={$progressStore === 0}
				>
					{$_('questionnaire.back')}
				</button>
				<button
					class="blue-button border-0 text-sm text-neutral-700 transition-colors disabled:cursor-not-allowed disabled:text-neutral-300"
					on:click={handleOnInput}
					disabled={shouldSkipBeDisabled}
				>
					{$_('questionnaire.next')}
				</button>
			</div>
		{/if}
	</div>
</div>

<style>
	.battery-layout {
		grid-template-rows: 100px 1fr 100px;
	}
</style>
