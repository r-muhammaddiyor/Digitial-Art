const openMenu = document.getElementById('Ymenu');
const closeMenu = document.getElementById('Xmenu');

openMenu.addEventListener('click', () => {
  closeMenu.classList.add('translate-x-0');
  openMenu.style.display = 'none';
});

closeMenu.addEventListener('click', () => {
  closeMenu.classList.remove('translate-x-0');
  setTimeout(() => {
    openMenu.style.display = '';
  }, 200);
});

// Loader
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const content = document.getElementById('content');

  setTimeout(() => {
    // loader yo‘qoladi
    loader.classList.add('-translate-y-full');

    // kontent chiqadi
    content.classList.remove('opacity-0');

  }, 1400);

  setTimeout(() => {
    document.body.classList.remove('overflow-hidden');
  }, 1500);
});
