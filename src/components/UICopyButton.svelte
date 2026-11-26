<script lang="ts">
	export let textCopy: string;
	export let textCopied: string;
	export let toCopy: string;

	let copiedActivated = false;

	const copyToClipboard = (text: string) => {
		navigator.clipboard.writeText(text).then(() => {
			copiedActivated = true;
			setTimeout(() => {
				copiedActivated = false;
			}, 2000);
		});
	};

	const handleClick = () => {
		copyToClipboard(toCopy);
	};
</script>

<button
	on:click={handleClick}
	class=" relative col-span-2 inline-flex items-center justify-center rounded-full bg-blue-700 px-7 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 xl:text-lg dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
>
	<span class:opacity-0={copiedActivated}>{textCopy}</span>
	<span class="absolute inline-flex items-center" class:hidden={!copiedActivated}>
		<svg
			class="me-1.5 h-3 w-3 text-white"
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 16 12"
		>
			<path
				stroke="currentColor"
				stroke-linecap="round"
				stroke-linejoin="round"
				stroke-width="2"
				d="M1 5.917 5.724 10.5 15 1.5"
			/>
		</svg>
		{textCopied}
	</span>
</button>
