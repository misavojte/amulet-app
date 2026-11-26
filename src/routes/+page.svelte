<!--
	Main experiment: language choice -> informed consent -> game -> questionnaire -> results.
-->
<script lang="ts">
	import { setContext } from 'svelte';
	import { goto } from '$app/navigation';
	import LanguagePick from '../components/LanguagePick.svelte';
	import Intro from '../components/Intro.svelte';
	import Game from '../components/Game.svelte';
	import Footer from '../components/Footer.svelte';
	import AppQuestionnaire from '../components/AppQuestionnaire.svelte';
	import type { GameConfig, GameState, Scenario } from '$lib';
	import { setupI18n } from '$lib/i18n';
	import { createResultSearchParams } from '$lib/results';
	import { fisherYatesShuffle } from '$lib/utils/shuffle';
	import { TimestampGameService } from '$lib/services/TimestampGameService';
	import { TimestampQuestionnaireService } from '$lib/services/TimestampQuestionnaireService';
	import { createUserState } from '../stores/UserState';
	import { getAuthAnonymousUser } from '../firebase';
	import { demoQuestions, gameQuestions, questions } from '../configs/questions';

	setupI18n();

	let stage: 'LanguagePick' | 'Info' | 'Experiment' | 'Questionnaire' = 'LanguagePick';

	const userState = createUserState();
	const sessionId = `${Date.now()}_${Math.random()}`;
	getAuthAnonymousUser().then((userId) => userState.set({ userId, sessionId }));
	setContext('userState', userState);

	// Random assignment to a scenario with probabilities 4/6 Random, 1/6 AlwaysWin, 1/6 AlwaysLose.
	const scenarios: Scenario[] = ['Random', 'Random', 'Random', 'Random', 'AlwaysWin', 'AlwaysLose'];
	const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];

	const gameConfig: GameConfig = {
		allowRepeat: false,
		numberOfRounds: 15,
		startScore: 0,
		scenario,
		priceOfAmulet: 0,
		scoreOnWin: 30
	};
	const timestampService = new TimestampGameService();

	let gameScore: number | null = null;

	const handleGameCompleteEnd = (e: CustomEvent<GameState>) => {
		gameScore = e.detail.score;
		stage = 'Questionnaire';
	};

	// Game evaluation first, then all 48 scale items shuffled together, demographics last.
	const questionnaire = [...gameQuestions, ...fisherYatesShuffle([...questions]), ...demoQuestions];
	const questionnaireService = new TimestampQuestionnaireService(userState);

	const handleQuestionnaireSaved = () => {
		const score = questionnaireService.lastScore;
		if (!score || gameScore === null) {
			throw new Error('Questionnaire or game score is missing');
		}
		goto(`result?${createResultSearchParams(score, gameScore)}`);
	};
</script>

{#if stage !== 'Experiment'}
	<div class="mx-auto flex min-h-screen max-w-screen-md flex-col items-center justify-between">
		<main class="flex h-full w-full flex-1 flex-col items-center justify-center">
			{#if stage === 'LanguagePick'}
				<LanguagePick on:localeChange={() => (stage = 'Info')} />
			{:else if stage === 'Info'}
				<Intro
					on:startExperiment={() => (stage = 'Experiment')}
					rounds={gameConfig.numberOfRounds}
				/>
			{:else if stage === 'Questionnaire'}
				<AppQuestionnaire
					questions={questionnaire}
					questionsService={questionnaireService}
					on:questionnaireDone={handleQuestionnaireSaved}
					on:questionnairePreliminaryEnd={handleQuestionnaireSaved}
				/>
			{/if}
		</main>
		<Footer />
	</div>
{/if}

{#if stage === 'Experiment' && $userState.userId && $userState.sessionId}
	<Game {gameConfig} {timestampService} on:gameCompleteEnd={handleGameCompleteEnd} />
{/if}
