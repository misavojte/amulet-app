<script lang="ts">
	import { PolarArea } from 'svelte-chartjs';
	import {
		Chart as ChartJS,
		Title,
		Tooltip,
		Legend,
		ArcElement,
		RadialLinearScale,
		type ChartData
	} from 'chart.js';

	export let data: ChartData<'polarArea', number[], string>;
	export let suggestedMin = 0;
	export let suggestedMax = 100;

	ChartJS.register(Title, Tooltip, Legend, ArcElement, RadialLinearScale);
</script>

<PolarArea
	{data}
	options={{
		responsive: true,
		aspectRatio: 1,
		scales: {
			r: { suggestedMin, suggestedMax, ticks: { font: { size: 14 } } }
		},
		plugins: {
			legend: { labels: { font: { size: 16 } } }
		}
	}}
/>
