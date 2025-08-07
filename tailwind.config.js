module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        // Add all your custom colors from the CSS variables
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        // Include all theme colors similarly
      },
      boxShadow: {
        elegant: 'var(--shadow-elegant)',
        game: 'var(--shadow-game)',
        cell: 'var(--shadow-cell)',
      },
      // Add other custom utilities
    },
  },
  plugins: [],
}