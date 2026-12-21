const headerMenu = document.querySelector('.header__nav');
const menuOpenButton = document.querySelector('.header__menu--btn');
const menuCloseButton = document.querySelector('.header__menu--close');
const menuLinks = headerMenu?.querySelectorAll('.header__menu--link');

if (headerMenu && menuOpenButton && menuCloseButton) {

  // Открытие меню
  const openMenu = () => {
    headerMenu.classList.add('is-open');
    menuOpenButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  // Закрытие меню
  const closeMenu = () => {
    headerMenu.classList.remove('is-open');
    menuOpenButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuOpenButton.addEventListener('click', openMenu);

  menuCloseButton.addEventListener('click', closeMenu);

  // Закрытие при выборе пункта меню
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Закрытие клавишей Escape
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && headerMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}