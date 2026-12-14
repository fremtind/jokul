import { URL, fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
        extensionAlias: {
            ".js": [".js", ".ts", ".tsx"],
            ".jsx": [".jsx", ".tsx"],
        },
    },
    test: {
        environment: "jsdom",
        include: ["src/**/*.test.?(c|m)ts?(x)"],
        passWithNoTests: true,
        // Fra Node 25 skygger Nodes egen localStorage (som er undefined uten
        // --localstorage-file) for jsdom sin. Slå den av, så jsdom sin brukes.
        execArgv: ["--no-experimental-webstorage"],
    },
});
