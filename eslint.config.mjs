import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default [
    js.configs.recommended,

    ...tseslint.configs.recommended,

    {
        files: ["**/*.ts"],

        languageOptions: {
            parserOptions: {
                project: "./tsconfig.json"
            }
        },

        rules: {
            "no-console": "off",

            "@typescript-eslint/no-explicit-any": "warn",

            "@typescript-eslint/no-unused-vars": [
                "warn",
                {
                    argsIgnorePattern: "^_"
                }
            ]
        }
    },

    {
        ignores: [
            "node_modules/**",
            "playwright-report/**",
            "test-results/**",
            "allure-results/**",
            "allure-report/**"
        ]
    }
];