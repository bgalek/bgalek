// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://bartosz.galek.com.pl',
	i18n: {
		locales: ['pl'],
		defaultLocale: 'pl',
		routing: {
			prefixDefaultLocale: false,
		},
	},
	markdown: {
		syntaxHighlight: false,
	},
	vite: {
		plugins: [tailwindcss()],
	},
	security: {
		csp: {
			algorithm: 'SHA-256',
			scriptDirective: {
				resources: ["'self'", 'https://plausible.io'],
			},
			directives: [
				"default-src 'none'",
				"base-uri 'self'",
				"form-action 'none'",
				"img-src 'self' data:",
				"font-src 'self'",
				"connect-src 'self' https://plausible.io",
				"object-src 'none'",
				"manifest-src 'self'",
				'upgrade-insecure-requests',
			],
		},
	},
});
