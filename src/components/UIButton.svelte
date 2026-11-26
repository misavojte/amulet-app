<script lang="ts">
	export let text: string;
	export let disabled: boolean = false;
</script>

<button
	on:click
	class="mb-2 me-2 rounded-full bg-blue-700 px-7 py-2.5 text-center text-sm font-medium text-white hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:cursor-not-allowed disabled:opacity-50 lg:text-lg dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
	{disabled}
>
	<slot />
	{text}
</button>
