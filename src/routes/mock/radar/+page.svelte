<!-- Thinking-style chart. Open with query parameters, e.g. ?a=20&b=12&c=18&d=24 -->
<script lang="ts">
	import { _ } from 'svelte-i18n';
	import ResultScales from '../../../components/ResultScales.svelte';
	import { THINKING_STYLE_KEYS } from '$lib/results';
</script>

<ResultScales keys={THINKING_STYLE_KEYS} title={$_('result.thinkingstyle.title')} />
