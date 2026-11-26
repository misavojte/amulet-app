<!-- Questionnaire without the game. Results are shown at /questionnaire/result. -->
<script lang="ts">
	import { goto } from '$app/navigation';
	import { base } from '$app/paths';
	import LanguagePick from '../../components/LanguagePick.svelte';
	import Footer from '../../components/Footer.svelte';
	import AppQuestionnaire from '../../components/AppQuestionnaire.svelte';
	import { setupI18n } from '$lib/i18n';
	import { createResultSearchParams } from '$lib/results';
	import { StandaloneQuestionnaireService } from '$lib/services/StandaloneQuestionnaireService';
	import { questions } from '../../configs/questions';

	setupI18n();

	let languagePicked = false;
	const service = new StandaloneQuestionnaireService();

	const showResult = () => {
		const score = service.lastScore;
		const query = score ? `?${createResultSearchParams(score)}` : '';
		goto(`${base}/questionnaire/result${query}`);
	};
</script>

<div class="mx-auto flex h-screen max-w-screen-md flex-col items-center justify-between">
	<main class="flex h-full w-full flex-col items-center justify-center overflow-auto">
		{#if !languagePicked}
			<LanguagePick on:localeChange={() => (languagePicked = true)} />
		{:else}
			<AppQuestionnaire
				questionsService={service}
				{questions}
				on:questionnairePreliminaryEnd={showResult}
				on:questionnaireDone={showResult}
			/>
		{/if}
	</main>
	<Footer />
</div>
