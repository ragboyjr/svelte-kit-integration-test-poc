import { JSDOM } from 'jsdom';
import { getQueriesForElement } from '@testing-library/dom';
import { testServerUrl } from '../setup';

/**
 * Make a GET request to the dev server and return a screen-like object for
 * querying the server-rendered HTML — similar to what Svelte Testing Library's
 * render() returns.
 *
 * @example
 * const screen = await navigate('/');
 * expect(screen.getByText('Hello world')).toBeTruthy();
 */
export async function navigate(path: string) {
	const url = `${testServerUrl}${path}`;
	const response = await fetch(url);
	const html = await response.text();

	// Parse the HTML with jsdom. runScripts is omitted (defaults to 'outside-only')
	// so the Vite virtual module <script> tags in the page are not executed.
	const { window } = new JSDOM(html, { url });

	const screen = getQueriesForElement(window.document.body);

	return {
		// All @testing-library/dom queries: getByText, getByRole, queryByText, findByText, …
		...screen,
		/** Raw HTML string returned by the server */
		html,
		/** The fetch Response object (for checking status, headers, etc.) */
		response,
		/** HTTP status code shortcut */
		status: response.status,
		/** The parsed document — use for direct DOM assertions if needed */
		document: window.document,
		/** Release jsdom resources after the test */
		cleanup: () => window.close()
	};
}
