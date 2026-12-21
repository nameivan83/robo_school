
const coachDialog = document.querySelector('.coach__dialog');

if (coachDialog) {

  // Кнопки открытия и закрытия
  const coachOpenButtons = document.querySelectorAll('.coach__btn');
  const coachCloseButton = coachDialog.querySelector('.coach__dialog--close, .coach__dialog-close-icon');

  // Элементы верхнего блока
  const dialogPhoto = coachDialog.querySelector('.coach__dialog--photo');
  const dialogName = coachDialog.querySelector('.coach__dialog--name');
  const dialogSpec = coachDialog.querySelector('.coach__dialog--spec');

  // Вкладки
  const tabs = coachDialog.querySelectorAll('.coach__dialog--tab');
  const panels = coachDialog.querySelectorAll('.coach__dialog--panel');

  // Обычный выпадающий список
  const select = coachDialog.querySelector('.coach__dialog--select');

  // Прокручиваемая область
  const scrollContainer = coachDialog.querySelector('.coach__dialog--scroll');

  // Данные преподавателей
  const coaches = {

    coach1: {
      name: 'Ирина Лайм',
      spec: 'Преподаватель по робототехнике',
      photo: '/images/coach1.webp',

      education: {
        items: [
          {
            period: 'Сентябрь 1995 — Июнь 2000',
            name: 'Санкт-Петербургский политехнический университет Петра Великого',
            details: [
              'Факультет: Компьютерных наук и технологий',
              'Специальность: Математика и компьютерные науки',
              'Форма обучения: Очная'
            ]
          }
        ],

        courses: [
          {
            period: 'Ноябрь 2020 — Февраль 2021',
            name: 'Программа дополнительного образования «3D Моделирование»',
            details: [
              'Место проведения: Институт дополнительного образования «Политех»',
              'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
            ]
          }
        ]
      },

      experience: {
        title: 'Опыт работы',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      },

      awards: {
        title: 'Награды',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      }
    },

    coach2: {
      name: 'Марина Орлова',
      spec: 'Преподаватель по робототехнике',
      photo: '/images/coach2.webp',

      education: {
        items: [
          {
            period: 'Сентябрь 1996 — Июнь 2001',
            name: 'Московский физико-математический институт',
            details: [
              'Факультет: Компьютерных наук и технологий',
              'Специальность: Математика и компьютерные науки',
              'Форма обучения: Очная'
            ]
          }
        ],

        courses: [
          {
            period: 'Сентябрь 2021 — Февраль 2022',
            name: 'Программа дополнительного образования «Робототехники»',
            details: [
              'Место проведения: Институт дополнительного образования «Политех»',
              'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
            ]
          }
        ]
      },

      experience: {
        title: 'Опыт работы',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      },

      awards: {
        title: 'Награды',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      }
    },

    coach3: {
      name: 'Максим Петров',
      spec: 'Преподаватель по программированию',
      photo: '/images/coach3.webp',

      education: {
        items: [
          {
            period: 'Сентябрь 1995 — Июнь 2000',
            name: 'Санкт-Петербургский политехнический университет Петра Великого',
            details: [
              'Факультет: Компьютерных наук и технологий',
              'Специальность: Математика и компьютерные науки',
              'Форма обучения: Очная'
            ]
          }
        ],

        courses: [
          {
            period: 'Ноябрь 2020 — Февраль 2021',
            name: 'Программа дополнительного образования «3D Моделирование»',
            details: [
              'Место проведения: Институт дополнительного образования «Политех»',
              'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
            ]
          }
        ]
      },

      experience: {
        title: 'Опыт работы',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      },

      awards: {
        title: 'Награды',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      }
    },

    coach4: {
      name: 'Константин Назаров',
      spec: 'Преподаватель по робототехнике',
      photo: '/images/coach4.webp',

      education: {
        items: [
          {
            period: 'Сентябрь 1995 — Июнь 2000',
            name: 'Санкт-Петербургский политехнический университет Петра Великого',
            details: [
              'Факультет: Компьютерных наук и технологий',
              'Специальность: Математика и компьютерные науки',
              'Форма обучения: Очная'
            ]
          }
        ],

        courses: [
          {
            period: 'Ноябрь 2020 — Февраль 2021',
            name: 'Программа дополнительного образования «3D Моделирование»',
            details: [
              'Место проведения: Институт дополнительного образования «Политех»',
              'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
            ]
          }
        ]
      },

      experience: {
        title: 'Опыт работы',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      },

      awards: {
        title: 'Награды',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      }
    },

    coach5: {
      name: 'Лиза Весенняя',
      spec: 'Преподаватель по программированию',
      photo: '/images/coach5.webp',

      education: {
        items: [
          {
            period: 'Сентябрь 1995 — Июнь 2000',
            name: 'Санкт-Петербургский политехнический университет Петра Великого',
            details: [
              'Факультет: Компьютерных наук и технологий',
              'Специальность: Математика и компьютерные науки',
              'Форма обучения: Очная'
            ]
          }
        ],

        courses: [
          {
            period: 'Ноябрь 2020 — Февраль 2021',
            name: 'Программа дополнительного образования «3D Моделирование»',
            details: [
              'Место проведения: Институт дополнительного образования «Политех»',
              'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
            ]
          }
        ]
      },

      experience: {
        title: 'Опыт работы',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      },

      awards: {
        title: 'Награды',
        text: 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ad ex eos, odio saepe assumenda debitis? Fugiat ut optio magnam similique molestias odit velit dolore! Facere illum expedita sunt pariatur fuga.'
      }
    }

  };


  // Переключение вкладок
  const activateTab = (selectedTab) => {

    tabs.forEach(tab => {
      const isActive = tab === selectedTab;

      tab.setAttribute('aria-selected', isActive);
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach(panel => {
      panel.hidden = panel.id !== selectedTab.getAttribute('aria-controls');
    });

    // Возвращаем прокрутку в начало
    if (scrollContainer) {
      scrollContainer.scrollTop = 0;
    }

    // Синхронизируем select с активной вкладкой
    updateDropdown(selectedTab);
  };


  // Синхронизация select с активной вкладкой
  const updateDropdown = (selectedTab) => {

    if (!selectedTab || !select) return;

    select.value = selectedTab.id;

  };


  // Формирование содержимого вкладки «Образование»
  const renderEducation = (education) => {

    const container = coachDialog.querySelector('.coach__dialog--education');

    if (!container) return;

    // Очищаем содержимое
    container.replaceChildren();

    // Если образование представлено обычным текстом
    if (typeof education === 'string') {

      const paragraph = document.createElement('p');
      paragraph.textContent = education;

      container.append(paragraph);
      return;
    }

    // Проверяем наличие структурированных данных
    if (!education || typeof education !== 'object') return;

    // Образование
    education.items?.forEach(item => {

      const block = document.createElement('div');
      block.classList.add('coach__dialog--education-item');

      // Период обучения
      const period = document.createElement('p');
      period.classList.add('coach__dialog--education-period');
      period.textContent = item.period;

      // Название учебного заведения
      const name = document.createElement('h3');
      name.classList.add('coach__dialog--education-name');
      name.textContent = item.name;

      // Дополнительная информация
      const details = document.createElement('div');
      details.classList.add('coach__dialog--education-details');

      item.details?.forEach(detail => {
        const paragraph = document.createElement('p');
        paragraph.textContent = detail;
        details.append(paragraph);
      });

      block.append(period, name, details);
      container.append(block);

    });


    // Курсы и тренинги
    if (education.courses?.length) {

      const title = document.createElement('h3');
      title.classList.add('coach__dialog--education-title');
      title.textContent = 'Курсы и тренинги';

      container.append(title);

      education.courses.forEach(course => {

        const block = document.createElement('div');
        block.classList.add('coach__dialog--education-course');

        // Период прохождения курса
        const period = document.createElement('p');
        period.classList.add('coach__dialog--education-period');
        period.textContent = course.period;

        // Название курса
        const name = document.createElement('h4');
        name.classList.add('coach__dialog--education-name');
        name.textContent = course.name;

        // Дополнительная информация
        const details = document.createElement('div');
        details.classList.add('coach__dialog--education-details');

        course.details?.forEach(detail => {
          const paragraph = document.createElement('p');
          paragraph.textContent = detail;
          details.append(paragraph);
        });

        block.append(period, name, details);
        container.append(block);

      });

    }

  };


  // Формирование содержимого вкладок «Опыт работы» и «Награды»
  const renderTextSection = (panel, section, defaultTitle) => {

    if (!panel) return;

    // Очищаем содержимое
    panel.replaceChildren();

    // Создаём заголовок
    const title = document.createElement('h3');
    title.classList.add('coach__dialog--section-title');

    // Если передан объект, используем его заголовок
    // Если строка — используем заголовок по умолчанию
    title.textContent = typeof section === 'object' && section !== null
      ? section.title
      : defaultTitle;

    // Создаём текст
    const text = document.createElement('p');
    text.classList.add('coach__dialog--section-text');

    text.textContent = typeof section === 'object' && section !== null
      ? section.text
      : section;

    panel.append(title, text);

  };


  // Открытие модального окна
  coachOpenButtons.forEach(button => {

    button.addEventListener('click', () => {

      const coach = coaches[button.dataset.coach];

      if (!coach) return;

      // Заполняем верхний блок
      dialogPhoto.src = coach.photo;
      dialogPhoto.alt = `Фото преподавателя ${coach.name}`;

      dialogName.textContent = coach.name;
      dialogSpec.textContent = coach.spec;

      // Заполняем образование
      renderEducation(coach.education);

      // Заполняем опыт работы
      const experiencePanel = coachDialog.querySelector('#panel-experience');

      renderTextSection(
        experiencePanel,
        coach.experience,
        'Опыт работы'
      );

      // Заполняем награды
      const awardsPanel = coachDialog.querySelector('#panel-awards');

      renderTextSection(
        awardsPanel,
        coach.awards,
        'Награды'
      );

      // При каждом открытии активируем первую вкладку
      activateTab(tabs[0]);

      // Открываем модальное окно
      coachDialog.showModal();

    });

  });


  // Обработчики переключения вкладок
  tabs.forEach(tab => {

    tab.addEventListener('click', () => {
      activateTab(tab);
    });

  });


  // Переключение вкладок стрелками клавиатуры
  tabs.forEach((tab, index) => {

    tab.addEventListener('keydown', event => {

      let nextIndex = index;

      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else {
        return;
      }

      event.preventDefault();

      tabs[nextIndex].focus();
      activateTab(tabs[nextIndex]);

    });

  });


  // Переключение вкладок через select
  select?.addEventListener('change', () => {

    const selectedTab = Array.from(tabs).find(
      tab => tab.id === select.value
    );

    if (selectedTab) {
      activateTab(selectedTab);
    }

  });


  // Закрытие по кнопке
  coachCloseButton.addEventListener('click', () => {
    coachDialog.close();
  });


  // Закрытие по клику на затемнённую область
  coachDialog.addEventListener('click', event => {

    if (event.target === coachDialog) {
      coachDialog.close();
    }

  });

}
