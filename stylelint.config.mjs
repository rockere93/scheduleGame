export default {
  extends: [
    "stylelint-config-recommended-scss" // Используем установленный конфиг
  ],
  plugins: ["stylelint-scss"],
  rules: {
    // Базовые правила для SCSS
    "scss/at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: ["use", "forward", "include", "mixin", "function"]
      }
    ],
    
    // Правила для переменных
    "scss/dollar-variable-pattern": null, 
    
    // Разрешить пустые блоки в миксинах и функциях
    "scss/at-rule-conditional-no-parentheses": null,
    
    // Дополнительные правила
    "no-descending-specificity": null, 
    "no-duplicate-selectors": null, 
    
    // Цвета
    "color-named": "never",
    "color-hex-length": "short",
    
    // Селекторы
    "selector-max-id": 1, 
    "selector-max-class": 4, 
    
    // Блоки
    "block-no-empty": true,
    
    // Дополнение для SCSS
    "scss/double-slash-comment-whitespace-inside": "always",
    "scss/operator-no-newline-after": true,
    "scss/operator-no-newline-before": true
  },
  ignoreFiles: [
    "node_modules/**/*",
    "dist/**/*",
    "**/*.min.css",
    "**/vendors/**/*",
    ]
};