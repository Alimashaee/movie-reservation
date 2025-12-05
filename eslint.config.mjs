// @ts-check
import eslint from '@eslint/js';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/** Convert all rules in a config array to warnings */
function downgradeAllRulesToWarn(configArray) {
  return configArray.map((block) => {
    if (!block.rules) return block;

    const newRules = {};
    for (const [rule, setting] of Object.entries(block.rules)) {
      // Convert: "error" -> "warn", ["error", ...] -> ["warn", ...]
      if (setting === 'error') newRules[rule] = 'warn';
      else if (Array.isArray(setting) && setting[0] === 'error') {
        newRules[rule] = ['warn', ...setting.slice(1)];
      } else {
        newRules[rule] = setting;
      }
    }

    return { ...block, rules: newRules };
  });
}

const config = tseslint.config(
  {
    ignores: ['eslint.config.mjs'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommendedTypeChecked,
  eslintPluginPrettierRecommended,
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.jest,
      },
      sourceType: 'commonjs',
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'warn',
      '@typescript-eslint/no-unsafe-argument': 'warn',
    },
  },
);

export default downgradeAllRulesToWarn(config);
