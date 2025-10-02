const path = require('path'); // Подключаем модуль Node.js для работы с путями на компьютере
const CopyPlugin = require('copy-webpack-plugin'); // Подключаем плагин для копирования файлов

module.exports = {
  entry: './src/main.js', // Указывает точку входа - наш главный JavaScript-файл проекта
  output: {
    filename: 'bundle.js', // Задаём название итоговому бандлу
    path: path.resolve(__dirname, 'build'), // Указываем, куда нужно положить бандл после создания
    clean: true, // Перед сохранением обновлённого бандла старые файлы будут удаляться
  },
  devtool: 'source-map', // Активируем генерацию source maps
  plugins: [
    new CopyPlugin({
      patterns: [{ from: 'public' }], // Копируем файлы из директории public в build
    }),
  ],
  module: {
    rules: [
      {
        test: /\\.js$/, // Указываем регулярным выражением, что преобразовывать нужно только JavaScript-файлы
        exclude: /(node_modules)/, // Уточняем, что файлы из директории node_modules трогать не нужно
        use: ['babel-loader'] // Указываем, какой лоадер использовать
      }
    ]
  }
};
