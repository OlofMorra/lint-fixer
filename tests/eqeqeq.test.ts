import { expect } from "@std/expect"
import plugin from "../src/plugin.ts";

Deno.test('random', () => {
    const result = Deno.lint.runPlugin(
        plugin,
        "eqeq.ts",
        "const _a = 1 == 2;"
    )

    expect(result).toHaveLength(1);
    expect(result[0].message).toBe("Use '===' instead of '=='");
    expect(result[0].fix).toBeDefined();

})