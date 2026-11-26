<!--
	Thinking style, belief inventory and combined results. The slot is rendered before the
	combined section (used for the game score on the main results page).
-->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import ResultScales from './ResultScales.svelte';
	import { BELIEF_INVENTORY_KEYS, THINKING_STYLE_KEYS } from '$lib/results';
</script>

<h1 class="mt-8 text-3xl font-bold lg:text-4xl">{$_('result.title')}</h1>
<ResultScales keys={THINKING_STYLE_KEYS} title={$_('result.thinkingstyle.title')} />
<ResultScales keys={BELIEF_INVENTORY_KEYS} title={$_('result.beliefinventory.title')} />
<slot />
<ResultScales
	keys={[...BELIEF_INVENTORY_KEYS, ...THINKING_STYLE_KEYS]}
	title={$_('result.combined.title')}
	description={$_('result.combined.description')}
/>
