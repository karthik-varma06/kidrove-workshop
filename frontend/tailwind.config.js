/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 20px 80px rgba(91, 91, 247, 0.25)"
      },
      backgroundImage: {
        "mesh-pattern":
          "radial-gradient(circle at 10% 10%, rgba(91,91,247,0.28), transparent 25%), radial-gradient(circle at 90% 20%, rgba(34,211,238,0.18), transparent 22%), radial-gradient(circle at 50% 90%, rgba(168,85,247,0.16), transparent 28%)"
      }
    }
  },
  plugins: []
};
