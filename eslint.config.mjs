import next from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier';

const config = [
  { ignores: ['.next/**', 'next-env.d.ts', 'public/**'] },
  ...next,
  prettier,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/static-components': 'warn',
    },
  },
];

export default config;
