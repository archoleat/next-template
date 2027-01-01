export default {
  '*': 'prettier --write --ignore-unknown',
  'src/**/*.{tsx,ts}': 'eslint --fix',
};
