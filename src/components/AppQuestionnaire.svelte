<!-- Turns question definitions into localised questions and runs the questionnaire. -->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import QuestionManager from './QuestionManager.svelte';
	import type {
		IQuestion,
		IQuestionBattery,
		IQuestionDefinition,
		ITimestampQuestionService
	} from '$lib/interfaces/IQuestion';

	export let questions: readonly IQuestionDefinition[] = [];
	export let questionsService: ITimestampQuestionService;

	// Texts come from `questions.<id>.question` and `questions.<id>.options.<value>` in the locale files.
	const localise = (question: IQuestionDefinition): IQuestion => {
		const headingText = $_(`questions.${question.id}.question`);
		switch (question.type) {
			case 'likert':
				return {
					...question,
					type: 'likert',
					headingText,
					options: question.options ?? [],
					label: {
						min: $_(`questions.${question.id}.options.1`),
						avg: $_(`questions.${question.id}.options.3`),
						max: $_(`questions.${question.id}.options.5`)
					}
				};
			case 'select':
				if (!question.options) {
					throw new Error(`Question ${question.id} has no options`);
				}
				return {
					...question,
					type: 'select',
					headingText,
					options: question.options.map((option) => ({
						id: option,
						label: $_(`questions.${question.id}.options.${option}`)
					}))
				};
			case 'text':
			case 'email':
			case 'number':
				return {
					...question,
					type: question.type,
					headingText,
					confirmText: $_('questionnaire.submitValue')
				};
		}
	};

	const questionConfig: IQuestionBattery = questions.map(localise);
</script>

<QuestionManager
	{questionsService}
	questions={questionConfig}
	showSkip={true}
	on:questionnaireDone
	on:questionnairePreliminaryEnd
/>
