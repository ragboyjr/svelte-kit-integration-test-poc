import { describe, it, expect } from 'vitest';
import { http, HttpResponse } from 'msw';
import { mswServer } from '../setup';
import { navigate } from '../helpers/navigate';

const TODO_API = 'https://jsonplaceholder.typicode.com/todos/1';

describe('Home page', () => {
	it('renders the todo title returned by the mocked API', async () => {
		mswServer.use(
			http.get(TODO_API, () =>
				HttpResponse.json({ id: 1, title: 'Buy oat milk', completed: false })
			)
		);

		const screen = await navigate('/');

		expect(screen.getByText('Buy oat milk')).toBeTruthy();
		expect(screen.getByText('Completed: No')).toBeTruthy();
	});

	it('shows "Yes" when the todo is already completed', async () => {
		mswServer.use(
			http.get(TODO_API, () =>
				HttpResponse.json({ id: 1, title: 'Write tests', completed: true })
			)
		);

		const screen = await navigate('/');

		expect(screen.getByText('Write tests')).toBeTruthy();
		expect(screen.getByText('Completed: Yes')).toBeTruthy();
	});

	it('returns a 200 status for the page', async () => {
		mswServer.use(
			http.get(TODO_API, () =>
				HttpResponse.json({ id: 1, title: 'Any task', completed: false })
			)
		);

		const { status } = await navigate('/');

		expect(status).toBe(200);
	});
});
