/** Night palette: ink-blue darks with moonlit foregrounds, and a cool slate
 * "dawn" for light mode. CSS keeps the OKLCH values; the matching sRGB values
 * support OpenGraph/Satori and syntax highlighting, which require hex colors.
 */
const color = (css: string, hex = css) => ({ css, hex });
const dawn = {
  50: color("oklch(.985 .004 255)", "#f8fafd"),
  100: color("oklch(.965 .006 255)", "#f1f4f7"),
  150: color("oklch(.945 .009 255)", "#e9edf3"),
  200: color("oklch(.91 .012 258)", "#dce2e9"),
  250: color("oklch(.92 .01 258)", "#e0e5eb"),
  300: color("oklch(.84 .018 260)", "#c4cbd7"),
  350: color("oklch(.8 .02 260)", "#b6becb"),
  400: color("oklch(.68 .02 265)", "#9298a5"),
  500: color("oklch(.54 .025 265)", "#686f7e"),
  600: color("oklch(.4 .028 265)", "#404857"),
  700: color("oklch(.3 .03 265)", "#262e3d"),
  800: color("oklch(.25 .05 265)", "#16213a"),
  900: color("oklch(.2 .03 265)", "#0f1624"),
};
const night = {
  50: color("oklch(.95 .012 255)", "#e9eff7"),
  100: color("oklch(.86 .02 258)", "#c9d2de"),
  200: color("oklch(.77 .025 260)", "#abb5c5"),
  300: color("oklch(.64 .03 262)", "#828d9f"),
  400: color("oklch(.5 .032 264)", "#5a6376"),
  500: color("oklch(.42 .04 265)", "#424d63"),
  600: color("oklch(.33 .038 266)", "#2c3549"),
  700: color("oklch(.26 .034 266)", "#1c2435"),
  750: color("oklch(.24 .032 266)", "#181f2f"),
  800: color("oklch(.225 .034 266)", "#141b2c"),
  900: color("oklch(.19 .03 266)", "#0d1321"),
  950: color("oklch(.155 .026 266)", "#070c17"),
};
const themes = {
  light: {
    background: dawn[50],
    foreground: dawn[900],
    "body-foreground": dawn[700],
    "copy-foreground": dawn[600],
    "muted-foreground": dawn[500],
    "subtle-foreground": dawn[400],
    card: dawn[100],
    "card-hover": dawn[150],
    border: dawn[200],
    "hover-border": dawn[300],
    line: dawn[250],
    decoration: dawn[350],
    highlight: color("oklch(.5 .14 264)", "#395eb2"),
    success: color("oklch(.55 .12 170)", "#008767"),
    warning: color("oklch(.6 .13 70)", "#b17000"),
    "selection-background": dawn[800],
    "selection-foreground": color("#ffffff"),
    "graph-0": color("oklch(.93 .01 258)", "#e4e8ef"),
    "graph-1": color("oklch(.83 .05 262)", "#b6c8e9"),
    "graph-2": color("oklch(.68 .1 264)", "#7997d6"),
    "graph-3": color("oklch(.52 .14 266)", "#4263b9"),
    "graph-4": color("oklch(.36 .13 268)", "#213480"),
  },
  dark: {
    background: night[950],
    foreground: night[50],
    "body-foreground": night[100],
    "copy-foreground": night[200],
    "muted-foreground": night[300],
    "subtle-foreground": night[400],
    card: night[900],
    "card-hover": night[800],
    border: night[700],
    "hover-border": night[600],
    line: night[750],
    decoration: night[500],
    highlight: color("oklch(.78 .1 255)", "#8cbaf7"),
    success: color("oklch(.8 .11 175)", "#66d5ba"),
    warning: color("oklch(.8 .12 80)", "#e6b55d"),
    "selection-background": color("oklch(.85 .06 255)", "#b4d0f5"),
    "selection-foreground": color("oklch(.17 .03 266)", "#090f1d"),
    "graph-0": color("oklch(.21 .03 266)", "#121826"),
    "graph-1": color("oklch(.32 .06 264)", "#233251"),
    "graph-2": color("oklch(.46 .1 262)", "#385790"),
    "graph-3": color("oklch(.62 .12 258)", "#5787ce"),
    "graph-4": color("oklch(.84 .08 252)", "#a5cffe"),
  },
};

type ThemeName = keyof typeof themes;
type ThemeToken = keyof typeof themes.light;
const resolveColors = (mode: ThemeName, format: "css" | "hex") =>
  Object.fromEntries(Object.entries(themes[mode]).map(([token, value]) => [token, value[format]])) as Record<ThemeToken, string>;

export const themeColors = { light: resolveColors("light", "css"), dark: resolveColors("dark", "css") };
export const themeSrgb = { light: resolveColors("light", "hex"), dark: resolveColors("dark", "hex") };

const aliases = {
  "card-foreground": "var(--foreground)",
  popover: "var(--card)",
  "popover-foreground": "var(--foreground)",
  muted: "var(--card)",
  accent: "var(--card-hover)",
  "accent-foreground": "var(--foreground)",
  secondary: "var(--card)",
  "secondary-foreground": "var(--copy-foreground)",
  primary: "var(--foreground)",
  "primary-foreground": "var(--background)",
  input: "var(--border)",
  ring: "var(--hover-border)",
  destructive: "var(--warning)",
  "chart-1": "var(--foreground)",
  "chart-2": "var(--copy-foreground)",
  "chart-3": "var(--muted-foreground)",
  "chart-4": "var(--subtle-foreground)",
  "chart-5": "var(--border)",
  sidebar: "var(--card)",
  "sidebar-foreground": "var(--foreground)",
  "sidebar-primary": "var(--primary)",
  "sidebar-primary-foreground": "var(--primary-foreground)",
  "sidebar-accent": "var(--accent)",
  "sidebar-accent-foreground": "var(--accent-foreground)",
  "sidebar-border": "var(--border)",
  "sidebar-ring": "var(--ring)",
  "banner-glow": "transparent",
  "overlay-background": "color-mix(in srgb, oklch(.155 .026 266) 92%, transparent)",
  "overlay-foreground": night[50].css,
  "overlay-hover": night[800].css,
};
const declarations = (values: Record<string, string>) => Object.entries(values).map(([key, value]) => `--${key}:${value}`).join(";");
export const themeStyles = `:root{${declarations({ ...themeColors.light, ...aliases })}}.dark{${declarations(themeColors.dark)}}`;
