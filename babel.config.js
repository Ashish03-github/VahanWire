module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@': './src',
          '@common': './src/common',
          '@modules': './src/modules',
          '@provider': './src/modules/provider',
          '@role': './src/modules/role',
          '@user': './src/modules/user',
          '@navigation': './src/navigation',
          '@store': './src/store',
          '@theme': './src/theme',
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    ],
  ],
};
