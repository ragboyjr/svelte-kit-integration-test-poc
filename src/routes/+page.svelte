<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<main>
	<h1>{data.todo.title}</h1>
	<p>Completed: {data.todo.completed ? 'Yes' : 'No'}</p>
</main>
