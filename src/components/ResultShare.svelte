<script lang="ts">
	import { _ } from 'svelte-i18n';
	import UiCopyButton from './UICopyButton.svelte';
	import { page } from '$app/stores';
	import { base } from '$app/paths';

	const toCopy = $page.url.href;
	const textCopyResult = $_('result.share.copyResult');
	const textCopyExperiment = $_('result.share.copyExperiment');
	const textCopied = $_('result.share.copied');

	const toCopyBase = $page.url.origin + base;
</script>

<div class="container mx-auto my-10 mb-20 flex w-full flex-col items-center p-4">
	<h2 class="text-2xl font-bold xl:text-3xl">{$_('result.share.title')}</h2>
	<p class="mb-4 mt-4 text-center text-lg">
		{$_('result.share.description')}
	</p>
	<div class="mt-4 flex w-full items-center justify-center gap-2">
		<UiCopyButton {toCopy} textCopy={textCopyResult} {textCopied} />
		<UiCopyButton toCopy={toCopyBase} textCopy={textCopyExperiment} {textCopied} />
	</div>
</div>
