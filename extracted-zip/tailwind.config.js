/** @type {import(&#39;tailwindcss&#39;).Config} */
export default {
  darkMode: [&#39;class&#39;],
  content: [
    &#39;./pages/**/*.{js,jsx}&#39;,
    &#39;./components/**/*.{js,jsx}&#39;,
    &#39;./app/**/*.{js,jsx}&#39;,
    &#39;./src/**/*.{js,jsx}&#39;,
  ],
  theme: {
    extend: {
      colors: {
        border: &#39;hsl(var(--border))&#39;,
        input: &#39;hsl(var(--input))&#39;,
        ring: &#39;hsl(var(--ring))&#39;,
        background: &#39;hsl(var(--background))&#39;,
        foreground: &#39;hsl(var(--foreground))&#39;,
        primary: {
          DEFAULT: &#39;hsl(var(--primary))&#39;,
          foreground: &#39;hsl(var(--primary-foreground))&#39;,
        },
        secondary: {
          DEFAULT: &#39;hsl(var(--secondary))&#39;,
          foreground: &#39;hsl(var(--secondary-foreground))&#39;,
        },
        destructive: {
          DEFAULT: &#39;hsl(var(--destructive))&#39;,
          foreground: &#39;hsl(var(--destructive-foreground))&#39;,
        },
        muted: {
          DEFAULT: &#39;hsl(var(--muted))&#39;,
          foreground: &#39;hsl(var(--muted-foreground))&#39;,
        },
        accent: {
          DEFAULT: &#39;hsl(var(--accent))&#39;,
          foreground: &#39;hsl(var(--accent-foreground))&#39;,
        },
        popover: {
          DEFAULT: &#39;hsl(var(--popover))&#39;,
          foreground: &#39;hsl(var(--popover-foreground))&#39;,
        },
        card: {
          DEFAULT: &#39;hsl(var(--card))&#39;,
          foreground: &#39;hsl(var(--card-foreground))&#39;,
        } },
      borderRadius: {
        lg: &#39;var(--radius)&#39;,
        md: &#39;calc(var(--radius) - 2px)&#39;,
        sm: &#39;calc(var(--radius) - 4px)&#39;,
      },
      animation: {
        &#39;spin-slow&#39;: &#39;spin 3s linear infinite&#39;,
      } },
  },
  plugins: [],
};
