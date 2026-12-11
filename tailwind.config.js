/** Milo design system (from the Figma tokens). */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        lime: "#B7F500",
        "on-lime": "#101010",
        "lime-light": "#F1FBD6",
        "lime-dark": "#91C400",
        ink: "#101010",
        "on-ink": "#FFFFFF",
        "ink-soft": "#1C1C1C",
        "ink-muted": "#292929",
        surface: "#F5F7F2",
        "surface-card": "#FFFFFF",
        outline: "#DCDED4",
        "text-muted": "#5C5F5C",
        "text-soft": "#A3A3A3",
        error: "#BA1A1A",
      },
      borderRadius: { sm: "4px", DEFAULT: "8px", md: "12px", lg: "16px", xl: "20px", full: "9999px" },
      spacing: { "page-margin": "24px", section: "80px" },
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        "display-lg": ["56px", { lineHeight: "62px", letterSpacing: "-1.2px", fontWeight: "700" }],
        "display-sm": ["32px", { lineHeight: "38px", letterSpacing: "-0.6px", fontWeight: "700" }],
        "headline-lg": ["38px", { lineHeight: "44px", letterSpacing: "-0.8px", fontWeight: "700" }],
        "headline-sm": ["28px", { lineHeight: "34px", letterSpacing: "-0.4px", fontWeight: "700" }],
        "headline-md": ["24px", { lineHeight: "30px", letterSpacing: "-0.3px", fontWeight: "600" }],
        "title-md": ["18px", { lineHeight: "24px", letterSpacing: "-0.2px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px" }],
        "body-md": ["15px", { lineHeight: "24px" }],
        "body-sm": ["13px", { lineHeight: "20px" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "label-sm": ["11px", { lineHeight: "16px", letterSpacing: "0.6px", fontWeight: "600" }],
        "mono-md": ["14px", { lineHeight: "20px", fontWeight: "500" }],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,16,16,0.04), 0 8px 24px rgba(16,16,16,0.06)",
      },
      transitionDuration: { state: "150ms", enter: "220ms" },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: { "fade-up": "fade-up 220ms cubic-bezier(0.2,0,0,1) both" },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
