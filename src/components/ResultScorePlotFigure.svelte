<script lang="ts">
	import { Bar } from 'svelte-chartjs';
	import {
		Chart,
		Title,
		Tooltip,
		Legend,
		BarElement,
		CategoryScale,
		LinearScale,
		type ChartData
	} from 'chart.js';

	export let data: ChartData<'bar', number[], string>;

	Chart.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);
</script>

<Bar
	{data}
	options={{
		responsive: true,
		aspectRatio: 4 / 3,
		plugins: {
			legend: { labels: { font: { size: 16 } } }
		},
		scales: {
			x: { ticks: { font: { size: 14 } } },
			y: { min: 0, ticks: { font: { size: 14 } } }
		}
	}}
/>
