import { defineConfig, lazyPlugins } from "vite-plus";
import react from "@vitejs/plugin-react";

export default defineConfig({
    staged: {
        "*": "vp check --fix",
    },
    fmt: {
        semi: true,
        tabWidth: 4,
        useTabs: false,
        singleQuote: false,
        sortPackageJson: true,
        printWidth: 80,
    },
    lint: {
        rules: {
            "vite-plus/prefer-vite-plus-imports": "error",
            "vite-plus/vitest-matcher-types": "error",
        },
        jsPlugins: [
            { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
        ],
        options: { typeAware: true, typeCheck: true },
    },
    plugins: lazyPlugins(() => [react()]),
    server: {
        port: 3000,
        strictPort: true,
    },
    preview: {
        port: 3001,
    },
    build: {
        outDir: "build",
    },
});
