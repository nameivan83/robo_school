
const coachSlider = document.querySelector('.coach__slider');

if (coachSlider) {
  // Элемент со всеми карточками преподавателей
  const coachList = coachSlider.querySelector('.coach__list');

  // Коллекция карточек преподавателей
  const coachCards = coachList.querySelectorAll('.coach__list--card');

  // Кнопки переключения слайдов
  const prevButton = document.querySelector('.coach__button--prev .coach__button');
  const nextButton = document.querySelector('.coach__button--next');

  // Элемент индикатора прогресса слайдера
  const progressBar = document.querySelector('.coach__progress-bar');

  // Текущий индекс слайда
  let currentIndex = 0;

  // Шаг перемещения слайдера
  let step = 0;

  // Флаг анимации
  let isAnimating = false;

  // Общее количество карточек
  const cardsCount = coachCards.length;

  // Данные для обработки свайпа
  let startX = 0;
  let startY = 0;
  let isPointerDown = false;

  // Если карточек нет, прекращаем инициализацию
  if (cardsCount > 0) {

    // ==========================================
    // ВЫЧИСЛЕНИЕ ШАГА СЛАЙДЕРА
    const calculateStep = () => {
      const cardWidth = coachCards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(coachList).columnGap) || 0;

      step = cardWidth + gap;
    };

    // ==========================================
    // ОБНОВЛЕНИЕ ИНДИКАТОРА ПРОГРЕССА
    const updateProgress = () => {
      if (!progressBar) return;

      const progress = (currentIndex + 1) / cardsCount;

      progressBar.style.transform = `scaleX(${progress})`;
    };

    // ==========================================
    // ЗАВЕРШЕНИЕ АНИМАЦИИ
    const finishAnimation = (callback) => {
      const onTransitionEnd = (event) => {
        if (event.target !== coachList || event.propertyName !== 'transform') return;

        coachList.removeEventListener('transitionend', onTransitionEnd);

        callback();
      };

      coachList.addEventListener('transitionend', onTransitionEnd);
    };

    // ==========================================
    // ПЕРЕКЛЮЧЕНИЕ НА СЛЕДУЮЩУЮ КАРТОЧКУ
    const nextSlide = () => {
      if (isAnimating || cardsCount < 2) return;

      isAnimating = true;

      // Перемещаем список влево на одну карточку
      coachList.style.transform = `translateX(-${step}px)`;

      finishAnimation(() => {

        // Отключаем анимацию
        coachList.style.transition = 'none';

        // Возвращаем список в исходную позицию
        coachList.style.transform = 'translateX(0)';

        // Перемещаем первую карточку в конец списка
        coachList.appendChild(coachList.firstElementChild);

        // Пересчитываем стили браузера
        coachList.offsetHeight;

        // Включаем анимацию
        coachList.style.transition = '';

        // Обновляем индекс
        currentIndex = (currentIndex + 1) % cardsCount;

        // Обновляем прогрессбар
        updateProgress();

        // Разрешаем следующее переключение
        isAnimating = false;
      });
    };

    // ==========================================
    // ПЕРЕКЛЮЧЕНИЕ НА ПРЕДЫДУЩУЮ КАРТОЧКУ
    const prevSlide = () => {
      if (isAnimating || cardsCount < 2) return;

      isAnimating = true;

      // Отключаем анимацию
      coachList.style.transition = 'none';

      // Перемещаем последнюю карточку в начало
      coachList.prepend(coachList.lastElementChild);

      // Подготавливаем список к анимации
      coachList.style.transform = `translateX(-${step}px)`;

      // Пересчитываем стили браузера
      coachList.offsetHeight;

      // Включаем анимацию и возвращаем список
      coachList.style.transition = '';
      coachList.style.transform = 'translateX(0)';

      finishAnimation(() => {

        // Обновляем индекс
        currentIndex = (currentIndex - 1 + cardsCount) % cardsCount;

        // Обновляем прогрессбар
        updateProgress();

        // Разрешаем следующее переключение
        isAnimating = false;
      });
    };

    // ==========================================
    // ОБРАБОТЧИКИ КНОПОК
    if (nextButton) {
      nextButton.addEventListener('click', nextSlide);
    }

    if (prevButton) {
      prevButton.addEventListener('click', prevSlide);
    }

    // ==========================================
    // ОБРАБОТКА СВАЙПОВ
    // Начало касания или перетаскивания
    coachSlider.addEventListener('pointerdown', (event) => {

      // Не запускаем свайп при нажатии на кнопки и ссылки
      if (event.target.closest('button, a')) return;

      if (isAnimating) return;

      startX = event.clientX;
      startY = event.clientY;

      isPointerDown = true;
    });

    // Завершение касания или перетаскивания
    coachSlider.addEventListener('pointerup', (event) => {
      if (!isPointerDown) return;

      isPointerDown = false;

      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;

      // Минимальная длина свайпа
      const swipeThreshold = 40;

      // Проверяем, что движение было преимущественно горизонтальным
      if (
        Math.abs(deltaX) > swipeThreshold &&
        Math.abs(deltaX) > Math.abs(deltaY) * 1.2
      ) {
        if (deltaX < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      }
    });

    // Отмена касания
    coachSlider.addEventListener('pointercancel', () => {
      isPointerDown = false;
    });

    // Если указатель вышел за пределы слайдера
    coachSlider.addEventListener('pointerleave', () => {
      isPointerDown = false;
    });

    // ==========================================
    // АДАПТАЦИЯ ПРИ ИЗМЕНЕНИИ РАЗМЕРА ОКНА
    window.addEventListener('resize', () => {
      calculateStep();
    });

    // ==========================================
    // ИНИЦИАЛИЗАЦИЯ СЛАЙДЕРА
    calculateStep();
    updateProgress();
  }
}
