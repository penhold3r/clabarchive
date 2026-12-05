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
});
