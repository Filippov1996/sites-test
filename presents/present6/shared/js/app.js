const App = require('platform/crm360/index');

// Подключение виджетов
const Dialog = require('widget/dialog');
const Trigger = require('widget/trigger');
const Resize = require('widget/resize');
const Anim = require('widget/anim');

// Удалить перед релизом
const dev = require('widget/dev');

const w = window;
const $ = require('jquery');

// Создание экземпляра App
const app = App({ meta: meta });

// Регистрация виджетов
app.widgets.register('i-dialog', Dialog);
app.widgets.register('i-trigger', Trigger);
app.widgets.register('i-resize', Resize);

// Возврат приложения в качестве модуля
module.exports = app;

global.$ = global.jQuery = $;
global.app = app;

$(function () {
  
  const resize = () => {
    const wrapper = document.querySelector('.t-wrapper');
    wrapper.classList.add('i-resize');
  };

  // Функция растягивания контента всех слайдов под экран планшета
  resize();

  app.slide.set(main);
  app.init();

  // Глобальный запуск виджета анимации
  Anim(app, document.body);
});
