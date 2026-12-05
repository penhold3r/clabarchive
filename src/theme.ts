import { createStyleSheet } from "@latty-ds/tokens/configure";

const GOOGLE_FONTS_URL =
	"https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap";

export const tokensCss = createStyleSheet({
	colors: {
		primary: "#1A5169",
		secondary: "#F06223",
	},
	font: {
		family: GOOGLE_FONTS_URL,
	},
	theme: "light",
	overrides: {
		"color-neutral-50": "#faf8f6",
		"color-neutral-100": "#f2efeb",
		"color-neutral-200": "#e5e1db",
		"color-neutral-300": "#cdc8c0",
		"color-neutral-400": "#a9a39b",
		"color-neutral-500": "#8a847c",
		"color-neutral-600": "#6b665f",
		"color-neutral-700": "#504c47",
		"color-neutral-800": "#37342f",
		"color-neutral-900": "#1e1c19",
	},
});
