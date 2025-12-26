import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: {
        ...globals.browser,  // Браузерные глобальные переменные
        ...globals.node,     // Node.js глобальные переменные (для конфигов)
      },
      ecmaVersion: "latest",
      sourceType: "module"
    },
    rules: {
      // Ваши правила...
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
      "no-var": "error",
      "prefer-const": "error"
    }
  }
]);