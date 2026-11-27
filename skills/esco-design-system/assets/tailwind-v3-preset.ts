/**
 * Esco Design System — Tailwind CSS v3 Preset
 * Usage in tailwind.config.ts:
 *   import escoPreset from "./styles/tailwind-v3-preset";
 *   export default { presets: [escoPreset], content: [...] };
 *
 * Requires styles/tokens.css imported in app/globals.css.
 */

export const escoPreset = {
  theme: {
    screens: {
      phone: "640px",
      toolbar: "780px",
      tablet: "900px",
      desktop: "1180px",
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--primary)",
          700: "var(--primary-700)",
          100: "var(--primary-100)",
          75: "var(--primary-75)",
          50: "var(--primary-50)",
        },
        navy: {
          DEFAULT: "var(--navy)",
          2: "var(--navy-2)",
          active: "var(--navy-active)",
          hover: "var(--navy-hover)",
          text: "var(--navy-text)",
          muted: "var(--navy-muted)",
          border: "var(--navy-border)",
        },
        surface: "var(--bg)",
        muted: {
          DEFAULT: "var(--muted)",
          2: "var(--muted-2)",
        },
        "surface-2": "var(--surface-2)",
        "row-hover": "var(--row-hover)",
        "row-sel": "var(--row-sel)",
        "row-sel-hover": "var(--row-sel-hover)",
        ink: "var(--ink)",
        scrim: "var(--scrim)",
        fg: {
          DEFAULT: "var(--fg)",
          2: "var(--fg-2)",
          3: "var(--fg-3)",
          4: "var(--fg-4)",
        },
        hairline: "var(--hairline)",
        "icon-quiet": "var(--icon-quiet)",
        idle: "var(--idle)",
        border: {
          DEFAULT: "var(--border)",
          2: "var(--border-2)",
          input: "var(--border-input)",
          hover: "var(--border-hover)",
          dash: "var(--border-dash)",
        },
        "grid-line": "var(--grid-line)",
        issued: { bg: "var(--issued-bg)", fg: "var(--issued-fg)" },
        approved: { bg: "var(--approved-bg)", fg: "var(--approved-fg)" },
        revision: { bg: "var(--revision-bg)", fg: "var(--revision-fg)" },
        rejected: { bg: "var(--rejected-bg)", fg: "var(--rejected-fg)" },
        pending: { bg: "var(--pending-bg)", fg: "var(--pending-fg)" },
        success: {
          DEFAULT: "var(--success)",
          bg: "var(--success-bg)",
          line: "var(--success-line)",
        },
        warning: {
          DEFAULT: "var(--warning)",
          bg: "var(--warning-bg)",
          line: "var(--warning-line)",
        },
        error: {
          DEFAULT: "var(--error)",
          700: "var(--error-700)",
          bg: "var(--error-bg)",
          line: "var(--error-line)",
          ink: "var(--error-ink)",
        },
        info: {
          DEFAULT: "var(--info)",
          bg: "var(--info-bg)",
        },
        neutral: {
          DEFAULT: "var(--neutral)",
          bg: "var(--neutral-bg)",
        },
      },
      fontFamily: {
        sans: ["var(--font)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        page: ["var(--fs-page)", { lineHeight: "1.25", fontWeight: "400" }],
        section: ["var(--fs-section)", { lineHeight: "1.35", fontWeight: "600" }],
        card: ["var(--fs-card)", { lineHeight: "1.4", fontWeight: "600" }],
        body: ["var(--fs-body)", { lineHeight: "1.5", fontWeight: "400" }],
        sub: ["var(--fs-sub)", { lineHeight: "1.45", fontWeight: "400" }],
        label: ["var(--fs-label)", { lineHeight: "1.4", fontWeight: "600" }],
        help: ["var(--fs-help)", { lineHeight: "1.4", fontWeight: "400" }],
        micro: ["var(--fs-micro)", { lineHeight: "1.3", fontWeight: "600" }],
      },
      spacing: {
        "sp-1": "var(--sp-1)",
        "sp-2": "var(--sp-2)",
        "sp-3": "var(--sp-3)",
        "sp-4": "var(--sp-4)",
        "sp-5": "var(--sp-5)",
        "sp-6": "var(--sp-6)",
        "sp-7": "var(--sp-7)",
        gutter: "var(--gutter)",
        "gutter-sm": "var(--gutter-sm)",
        "ctrl-xs": "var(--h-xs)",
        "ctrl-sm": "var(--h-sm)",
        "ctrl-md": "var(--h-md)",
        "ctrl-lg": "var(--h-lg)",
        "ctrl-xl": "var(--h-xl)",
        navbar: "var(--navbar-h)",
        sidebar: "var(--sidebar-w)",
        "sidebar-collapsed": "var(--sidebar-w-collapsed)",
      },
      borderRadius: {
        tick: "var(--radius-tick)",
        control: "var(--radius-control)",
        field: "var(--radius-field)",
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        "esco-sm": "var(--shadow-sm)",
        esco: "var(--shadow)",
        "esco-md": "var(--shadow-md)",
        "esco-lg": "var(--shadow-lg)",
      },
    },
  },
} as const;

export default escoPreset;

