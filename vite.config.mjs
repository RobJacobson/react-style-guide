import { defineConfig } from "vite-plus";

import { oxlintConfig } from "@robjacobson/react-style-guide/oxlint";

export default defineConfig({
  lint: {
    extends: [oxlintConfig],
    env: oxlintConfig.env,
    ignorePatterns: oxlintConfig.ignorePatterns,
  },
});
