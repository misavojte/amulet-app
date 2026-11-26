<!-- Short questionnaire; answers are scored locally and printed to the console. -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import AppQuestionnaire from '../../../components/AppQuestionnaire.svelte';
	import { createResultSearchParams } from '$lib/results';
	import { MockTimestampQuestionnaireService } from '$lib/services/MockTimestampQuestionnaireService';
	import { mockQuestions } from '../../../configs/questions';

	const service = new MockTimestampQuestionnaireService();

	const showResult = () => {
		if (!service.lastScore) return;
		goto(`${base}/questionnaire/result?${createResultSearchParams(service.lastScore)}`);
	};
</script>

<AppQuestionnaire
	questionsService={service}
	questions={mockQuestions}
	on:questionnairePreliminaryEnd={showResult}
	on:questionnaireDone={showResult}
/>
