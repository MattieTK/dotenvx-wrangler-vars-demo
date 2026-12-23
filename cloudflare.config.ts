import { bindings, defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'dotenvx-wrangler-vars-demo',
		compatibilityDate: '2026-01-01',
		compatibilityFlags: ['nodejs_compat'],
		entrypoint: 'src/index.ts',
		observability: {
			enabled: true,
		},
		env: {
			/**
			 * ENCRYPTED ENVIRONMENT VARIABLES
			 *
			 * These values are encrypted with dotenvx and safe to commit.
			 * The encrypted values can only be decrypted with DOTENV_PRIVATE_KEY,
			 * which is stored as a Cloudflare secret (never in this file).
			 *
			 * To add a new encrypted secret:
			 * 1. Add plaintext to .env: MY_NEW_SECRET="value"
			 * 2. Run: npx dotenvx encrypt
			 * 3. Copy the encrypted value here as bindings.text("encrypted:...")
			 * 4. Delete the .env file (optional, but recommended)
			 */
			DOTENV_PUBLIC_KEY: bindings.text('03d704dd52fa62efe9d16c36735b1514741bd1bb2b1c01037ab86de41c21156b79'),
			MY_SECRET: bindings.text(
				'encrypted:BHqsy5L4LfHjD0zZ96euKQY3CgxAF/9v1cV5ztILUc0QY5cYGVV8eZc7dJvcUYaBcjcPX+dIT/ruuGtwjqTwFQP/hZVnyTGA1zoI/zu2QkowV76JfgkvaYpwPBJLnSfu5wBZnrjzCq6ROx2OR4FTFpdoEZYe97w=',
			),
			NOT_ENCRYPTED: bindings.text('just a normal value'),

			/**
			 * Decryption key for the encrypted values above. Set it as a Cloudflare
			 * secret in production and in .dev.vars for local development.
			 */
			DOTENV_PRIVATE_KEY: bindings.secret(),

			/**
			 * KV Namespace binding - demonstrates that bindings are preserved
			 * when using withSecrets(). The KV object passes through unchanged.
			 */
			DEMO_KV: bindings.kv({
				id: 'xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
			}),
		},
	},
});
