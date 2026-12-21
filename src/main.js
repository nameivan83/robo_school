// импорт всех стилей
import './main.scss';

// импорт JS-функций
import './assets/js/header_menu.js';
import './assets/js/coach-slider.js';
import './assets/js/coach-modal.js';

import { initFormMasks } from './assets/js/form.js';
// Запуск JS после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
  initFormMasks();
});
