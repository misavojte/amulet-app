<!-- Connects the question battery to a service that stores answers and results. -->
<script lang="ts">
	import { createEventDispatcher } from 'svelte';
	import QuestionBattery from './QuestionBattery.svelte';
	import type {
		IQuestionBattery,
		IQuestionResponse,
		ITimestampQuestionService
	} from '$lib/interfaces/IQuestion';

	export let questionsService: ITimestampQuestionService;
	export let questions: IQuestionBattery;
	export let showProgress = true;
	export let showSkip = false;

	const dispatch = createEventDispatcher<{
		questionnaireDone: IQuestionResponse[];
		questionnairePreliminaryEnd: IQuestionResponse[];
		questionnaireAnswer: IQuestionResponse;
	}>();

	// Results are saved before the parent is notified, so it can navigate away safely.
	const handleDone = async (e: CustomEvent<IQuestionResponse[]>) => {
		await questionsService.saveQuestions(e.detail);
		dispatch('questionnaireDone', e.detail);
	};

	const handlePreliminaryEnd = async (e: CustomEvent<IQuestionResponse[]>) => {
		await questionsService.saveQuestions(e.detail);
		dispatch('questionnairePreliminaryEnd', e.detail);
	};

	const handleAnswer = (e: CustomEvent<IQuestionResponse>) => {
		questionsService.saveTimestampQuestion(e.detail.id, e.detail.value);
		dispatch('questionnaireAnswer', e.detail);
	};
</script>

<div class="grid h-full w-full grow overflow-hidden">
	<QuestionBattery
		{questions}
		{showProgress}
		{showSkip}
		on:questionnaireStart={() => questionsService.startQuestions()}
		on:questionnaireAnswer={handleAnswer}
		on:questionnaireDone={handleDone}
		on:questionnairePreliminaryEnd={handlePreliminaryEnd}
	/>
</div>
