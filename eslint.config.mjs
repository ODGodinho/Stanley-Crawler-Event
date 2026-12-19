import rules from "@odg/eslint-config";

export default [
    ...rules,
    {

        // The runtime is Bun, so its global is as much a given here as `process` is.
        languageOptions: {
            globals: {
                Bun: "readonly",
            },
        },
    },
];
