import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
    //rule 추가
    {
        rules: {
            "@typescript-eslint/no-unused-vars": "warn", //선언했는데 안 쓰는 변수를 막는 규칙
            "@typescript-eslint/no-explicit-any": "off", // * 외부 API나 레거시 코드 통합 시 점진적 타이핑을 위해
            //* any 타입 사용을 허용함
        }
    },

  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
];

export default eslintConfig;
