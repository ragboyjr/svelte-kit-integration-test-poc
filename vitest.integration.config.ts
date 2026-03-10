import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		name: 'integration',
		include: ['tests/integration/**/*.test.ts'],
		setupFiles: ['./tests/setup.ts'],
		pool: 'forks',
		poolOptions: {
			forks: {
				// All test files share one fork → one dev server instance
				singleFork: true
			}
		},
		testTimeout: 30_000,
		hookTimeout: 60_000
	}
});
