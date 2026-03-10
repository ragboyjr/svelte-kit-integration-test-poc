import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
	const todo = await response.json();
	return { todo };
};
