module.exports = {
	darkMode: "class", // 🔥 REQUIRED
	content: [
		"./app/**/*.{js,ts,jsx,tsx}",
		"./components/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		extend: {
			fontFamily: {
				mono: ["var(--font-space-mono)"],
			},
		},
	},
	plugins: [require("tailwind-scrollbar")],

};
