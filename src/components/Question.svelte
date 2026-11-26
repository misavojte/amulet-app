<script lang="ts">
	export let questionText: string;
	export let isRequired: boolean = false;
</script>

<!-- Question heading; the slot holds the answer input. Each question type provides its own form. -->
<div class="flex h-full grow flex-col items-center justify-center gap-8 text-neutral-700">
	<div class="text-center text-xl font-bold xl:text-2xl 2xl:text-3xl">
		{questionText}
		{#if isRequired}
			<span class="text-red-500">*</span>
		{/if}
	</div>
	<slot />
</div>
