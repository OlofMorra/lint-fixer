import {eqeqeq} from "./rules/eqeqeq.ts";

const plugin: Deno.lint.Plugin = {
    name: "unused-fixer",
    rules: {
        "eqeqeq": eqeqeq,
    },
};

export default plugin;