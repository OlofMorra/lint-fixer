export const eqeqeq = {
    create(context: any): Deno.lint.LintVisitor {
        return {
            BinaryExpression(node) {
                if (node.operator === "==" || node.operator === "!=") {
                    // Report a lint error with a custom message
                    context.report({
                        node,
                        message: `Use '${node.operator === "==" ? "===" : "!==" }' instead of '${node.operator}'`,
                        // Optional: Provide a fix, which can be applied when
                        // the user runs `deno lint --fix`
                        fix(fixer: { replaceTextRange: (arg0: [number, number], arg1: string) => any; }) {
                            const fixedOperator = node.operator === "==" ? "===" : "!==";
                            return fixer.replaceTextRange(
                                [node.left.range[1], node.right.range[0]],
                                ` ${fixedOperator} `,
                            );
                        },
                    });
                }
            },
        };
    },
};