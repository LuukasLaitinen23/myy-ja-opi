const loadNav = (userData) => {
    const pathname = window.location.pathname.split('/').pop() || 'index.html';
    const main = document.querySelector('main');
    let yourId;
    if (userData) {
        yourId = userData.user_id;
    }
    else {
        yourId = 0;
    }
    let navHtml = `
<nav id="bottom-nav"
    class="mobile-only fixed inset-x-4 bottom-4 z-20 rounded-full border border-white/50 bg-white/40 px-3 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-150">
    <ul class="flex h-16 items-center justify-around">

      <li>
        <a href="index.html" data-nav="home"
          class="nav-item flex flex-col items-center gap-1 text-[11px] font-medium text-gray-500">
          <i class="fa-solid fa-house text-xl"></i>
          Etusivu
        </a>
      </li>

      <li>
        <a href="upload.html" data-nav="add" data-auth-trigger data-auth-title="Kirjaudu myydäksesi"
          data-auth-text="Jotta voit myydä tuotteita, sinun täytyy kirjautua sisään tai rekisteröityä."
          class="nav-item flex flex-col items-center gap-1 text-[11px] font-medium text-gray-500">
          <i class="fa-solid fa-plus text-xl"></i>
          Lisää oma
        </a>
      </li>

      <li>
        <a href="user.html?=${yourId}" data-nav="profile" data-auth-trigger
          class="nav-item flex flex-col items-center gap-1 text-[11px] font-medium text-gray-500">
          <i class="fa-solid fa-user text-xl"></i>
          Oma käyttäjä
        </a>
      </li>

    </ul>
  </nav>
  `;
    main.insertAdjacentHTML('afterend', navHtml);
    const items = document.querySelectorAll('#bottom-nav .nav-item');
    const pageToNav = {
        'index.html': 'home',
        'upload.html': 'add',
        'user.html': 'profile',
    };
    const activeName = pageToNav[pathname] ?? null;
    items.forEach((el) => {
        const isActive = el.dataset.nav === activeName;
        el.classList.toggle('text-blue-600', isActive);
        el.classList.toggle('text-gray-500', !isActive);
    });
};
export { loadNav };
