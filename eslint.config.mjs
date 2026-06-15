import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import tailwind from "eslint-plugin-tailwindcss";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  ...tailwind.configs["flat/recommended"],
  {
    settings: {
      tailwindcss: {
        callees: ["classnames", "clsx", "ctl", "cva", "tv"],
        classRegex: "^(class(Name)?|.*[vV]ariants|sizes|baseStyles)$",
      }
    },
    rules: {
      "tailwindcss/no-arbitrary-value": "error",
      "tailwindcss/no-custom-classname": [
        "error",
        {
          "whitelist": [
            "bg-brand", "text-brand", "border-brand",
            "bg-brand\\/2", "bg-brand\\/3", "bg-brand\\/8",
            "border-brand\\/8",
            "bg-surface", "text-surface", "border-surface", "bg-surface\\/98",
            "bg-action", "text-action", "border-action",
            "bg-accent", "text-accent", "border-accent",
            "dark", "hero-bg", "section-alt-bg", "dev-canary"
          ]
        }
      ]
    }
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
