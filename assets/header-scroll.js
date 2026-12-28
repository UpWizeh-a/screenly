(() => {
  const header = document.querySelector('.topbar');
  if (!header) return;

  const showAtTop = 80;
  let lastScrollY = window.scrollY;
  let framePending = false;

  function updateHeader() {
    const currentScrollY = window.scrollY;
    const menuOpen = document.querySelector('.menu-toggle')?.getAttribute('aria-expanded') === 'true';
    const focusedInHeader = header.contains(document.activeElement);

    if (
      currentScrollY <= showAtTop ||
      currentScrollY < lastScrollY - 4 ||
      menuOpen ||
      focusedInHeader
    ) {
      header.classList.remove('is-hidden');
    } else if (currentScrollY > lastScrollY + 4) {
      header.classList.add('is-hidden');
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => {
      updateHeader();
      framePending = false;
    });
  }, { passive: true });

  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
})();
