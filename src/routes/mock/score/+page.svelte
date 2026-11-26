<!-- Score chart with fixed example values. -->
<script lang="ts">
	import ResultScorePlot from '../../../components/ResultScorePlot.svelte';
	import { GameScoreGetterServiceMock } from '$lib/services/GameScoreGetterService';
</script>

<ResultScorePlot service={new GameScoreGetterServiceMock()} />
