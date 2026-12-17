import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		container: {
			screens: {
				sm: '640px',
				md: '768px',
				lg: '768px',
				xl: '768px',
				'2xl': '768px'
			}
		},
		extend: {}
	},
	plugins: [typography]
};
