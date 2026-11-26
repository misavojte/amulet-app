<script lang="ts">
	/** 0-based index of the current question. */
	export let currentValue = 0;
	/** Total number of questions. */
	export let maxValue = 0;

	// Show a sliver of progress on the first question so the bar is visible.
	const minimumValue = 0.05 / maxValue;
	$: progress = (Math.max(minimumValue, currentValue) / maxValue) * 100;

	$: progressStyle = `width: ${progress}%;`;
</script>

<div class="h-2 w-full overflow-hidden rounded-md bg-neutral-300">
	<div class="h-2 rounded-md bg-blue-500 transition-all" style={progressStyle} />
</div>
