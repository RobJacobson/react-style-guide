import type { OxlintConfig } from "vite-plus/lint";

/** Shared React and TypeScript rules, plugins, and default environments. */
export const oxlintConfig: OxlintConfig & Required<Pick<OxlintConfig, "env" | "ignorePatterns">>;
