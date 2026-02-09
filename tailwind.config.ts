import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                obsidian: "#050505",
                caramel: "#D4A373",
                "void-black": "#000000",
                "acid-green": "#CCFF00",
                "caution-yellow": "#FFFF00",
                "hyper-pink": "#FF00FF",
                "rebel-grey": "#1A1A1A",
            },
            fontFamily: {
                sans: ['var(--font-inter)'],
                display: ["var(--font-archivo)", "sans-serif"],
                mono: ["var(--font-space)", "monospace"],
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
                "gradient-conic":
                    "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
            },
        },
    },
    plugins: [],
};
export default config;
