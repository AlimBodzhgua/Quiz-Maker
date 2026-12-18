import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
	initialColorMode: 'light',
	useSystemColorMode: false,
};

export const theme = extendTheme({
	config,
	semanticTokens: {
		colors: {
			bg: {
				primary: { _light: '#ffffff', _dark: '#0f1115' },
				secondary: { _light: '#f6f6f6', _dark: '#171a21' },
				blue: { _light: '#0E6FE4', _dark: '#7aa7ff' },
				green: { _light: '#68AF15', _dark: '#23845a' },
				red: { _light: '#D30000', _dark: '#c23b47' },
				white: { _light: '#f9f9f9', _dark: '#1e222b' },
			},
			border: {
				white: { _light: '#e8e8e8', _dark: '#2c313c' },
			},
			overlay: {
				primary: { _light: '#0000007a', _dark: 'rgba(0, 0, 0, 0.65)' },
			},
			text: {
				primary: { _light: '#000000', _dark: '#e6e8ee' },
				secondary: { _light: '#000000', _dark: '#e6e8ee' },
			},
			blue: {
				200: { default: '#90cdf4', _dark: '#7aa7ff' },
				400: { default: '#4299e1', _dark: '#1a202c' },
				500: { default: '#3b82f6', _dark: '#1a202c' },
			},
			red: {
				200: { default: '#FEB2B2', _dark: '#f28b94' },
			},
			blackAlpha: {
				200: { default: '#0000007a', _dark: '#ffffff14' },
				600: { default: '#0000007a', _dark: '#9aa3b2' },
				700: { default: '#000000a3', _dark: '#e6e8ee' },
				800: { default: '#000000cc', _dark: '#e6e8ee' },
			},
			gray: {
				50: { default: '#F7FAFC', _dark: '#1e222b' },
				100: { default: '#EDF2F7', _dark: '#3a404d' },
				200: { default: '#E2E8F0', _dark: '#2c313c' },
				400: { default: '#A0AEC0', _dark: '#9aa3b2' },
				500: { default: '#718096', _dark: '#9aa3b2' },
			},
		},
	},
});