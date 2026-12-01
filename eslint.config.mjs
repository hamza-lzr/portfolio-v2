import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // Company logos are tiny pre-sized webp files; next/image is used for the screenshot.
    rules: { "@next/next/no-img-element": "off" },
  },
  {
    ignores: [".next/**", "out/**", "build/**", "public/demos/**", "next-env.d.ts"],
  },
];

export default eslintConfig;

