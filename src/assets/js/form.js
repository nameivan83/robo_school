// js/masks.js

/**
 * Поиск полей по placeholder (и резервно по type).
 */
function findInputs(root = document) {
  const nameInputs = [
    ...root.querySelectorAll('input[placeholder="Имя"]'),
  ];
  const phoneInputs = [
    ...root.querySelectorAll('input[placeholder="Телефон"]'),
  ];
  const emailInputs = [
    ...root.querySelectorAll('input[type="email"]'),
    ...root.querySelectorAll('input[placeholder="E-mail"]'),
  ];
  // Убираем дубли (если поле совпало по двум селекторам)
  const unique = (arr) => [...new Set(arr)];
  return {
    names: unique(nameInputs),
    phones: unique(phoneInputs),
    emails: unique(emailInputs),
  };
}

/**
 * Маска имени: только русские буквы, пробел, дефис.
 */
export function initNameMask(inputs) {
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      const cleaned = input.value.replace(/[^А-Яа-яЁё\s-]/g, '');
      input.value = cleaned.replace(/\s{2,}/g, ' ').replace(/-{2,}/g, '-');
    });

    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData('text') || '';
      const cleaned = text.replace(/[^А-Яа-яЁё\s-]/g, '');
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, start) + cleaned + input.value.slice(end);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
}

/**
 * Маска телефона: +7 (___) ___-__-__
 */
export function initPhoneMask(inputs) {
  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      if (!input.value) input.value = '+7 (';
    });

    input.addEventListener('input', () => {
      let digits = input.value.replace(/\D/g, '');

      if (digits.length && digits[0] !== '7') {
        digits = '7' + digits;
      }

      if (!digits) {
        input.value = '';
        return;
      }

      let formatted = '+7';
      if (digits.length > 1) formatted += ' (' + digits.slice(1, 4);
      if (digits.length >= 5) formatted += ') ' + digits.slice(4, 7);
      if (digits.length >= 8) formatted += '-' + digits.slice(7, 9);
      if (digits.length >= 10) formatted += '-' + digits.slice(9, 11);

      input.value = formatted;
    });

    input.addEventListener('blur', () => {
      const digits = input.value.replace(/\D/g, '');
      if (digits.length < 11) input.value = input.value.trim();
    });
  });
}

/**
 * Валидация e-mail.
 */
export function initEmailValidation(inputs) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  inputs.forEach((input) => {
    // Сохраняем тип, но отключаем встроенную проверку браузера,
    // чтобы не было конфликта с нашей логикой
    input.setAttribute('novalidate', 'true'); // не поможет на input, см. ниже
    input.type = 'text';                      // проще: сделать обычным text
    input.setAttribute('inputmode', 'email');
    input.setAttribute('autocomplete', 'email');

    const sanitize = () => {
      // Разрешаем только латиницу, цифры и символы e-mail
      let v = input.value
        .replace(/\s+/g, '')                 // пробелы убираем
        .replace(/[^A-Za-z0-9@._+-]/g, '')   // всё, кроме допустимых, вырезаем
        .toLowerCase();
      // Не больше одной @
      const at = v.indexOf('@');
      if (at !== -1) {
        v = v.slice(0, at + 1) + v.slice(at + 1).replace(/@/g, '');
      }
      input.value = v;
    };

    const validate = () => {
      const ok = emailRegex.test(input.value);
      input.classList.toggle('is-invalid', !ok && input.value.length > 0);
      input.setCustomValidity(
        !ok && input.value.length > 0 ? 'Введите корректный e-mail' : ''
      );
      return ok;
    };

    input.addEventListener('input', () => {
      sanitize();
      validate();
    });

    input.addEventListener('blur', validate);
  });
}

/**
 * Общая инициализация.
 */
export function initFormMasks(root = document) {
  const { names, phones, emails } = findInputs(root);
  initNameMask(names);
  initPhoneMask(phones);
  initEmailValidation(emails);
}