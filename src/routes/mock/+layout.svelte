<!--
	Development pages for testing parts of the app without writing study data.
	The layout handles language choice and anonymous sign-in for all /mock pages.
-->
<script lang="ts">
	import { setContext } from 'svelte';
	import LanguagePick from '../../components/LanguagePick.svelte';
	import Footer from '../../components/Footer.svelte';
	import UiLoader from '../../components/UILoader.svelte';
	import { setupI18n } from '$lib/i18n';
	import { createUserState } from '../../stores/UserState';
	import { getAuthAnonymousUser } from '../../firebase';

	setupI18n();

	let languagePicked = false;

	const userState = createUserState();
	setContext('userState', userState);
	getAuthAnonymousUser().then((userId) => userState.set({ userId, sessionId: 'mock' }));
</script>

<div class="mx-auto flex h-screen max-w-screen-md flex-col items-center justify-between">
	<main class="flex h-full w-full flex-col items-center justify-center overflow-auto">
		{#if !languagePicked}
			<LanguagePick on:localeChange={() => (languagePicked = true)} />
		{:else if $userState.userId}
			<slot />
		{:else}
			<UiLoader />
		{/if}
	</main>
	<Footer />
</div>
