import { imgUrl } from "./variables";
const loadNav = (userData) => {
    const pathname = window.location.pathname.split('/').pop() || 'index.html';
    const main = document.querySelector('main');
    let yourId, username, avatarUrl;
    if (userData) {
        yourId = userData.user_id;
        avatarUrl = `${imgUrl}${userData.avatar}`;
        username = userData.username;
    }
    else {
        yourId = 0;
        avatarUrl = 'images/user-svgrepo-com.svg';
        username = "Kirjaudu";
    }
     let headerHtml = `
  <header class="
    flex flex-wrap justify-between items-center gap-8
    sticky top-0 z-10
    w-full
    p-3
    text-white bg-blue-600 shadow-lg shadow-black-950/25
    ">

    <a class="flex items-center" id="website-title" href="index.html">
      <img src="images/myy-ja-opi-logo.png" alt="Myy ja Opi" class="h-10 w-auto md:h-12" fetchpriority="high">
    </a>

    <nav id="top-navi" class="relative flex flex-wrap items-center gap-2">

      <a href="upload.html" data-auth-trigger data-auth-title="Kirjaudu myydäksesi"
        data-auth-text="Jotta voit myydä tuotteita, sinun täytyy kirjautua sisään tai rekisteröityä." class="flex flex-row items-center gap-2
        rounded-full bg-orange-400 text-white p-3
        hover:bg-orange-300
        active:bg-orange-500"><i class="fa-solid fa-plus"></i><span class="nav-label">Myy tuote</span></a>

      <a href="user.html?=${yourId}" data-auth-trigger class="
        flex items-center gap-2
        rounded-full bg-transparent text-white p-2
        border border-white/20
        hover:bg-blue-500
        active:bg-blue-700
        ">
        <img class="rounded-full size-10 p-1 bg-white" id="nav-user-avatar" alt="User avatar"
          src="${avatarUrl}">
        <span id="nav-user-name" class="nav-label">${username}</span>
      </a>

    </nav>

  </header>`;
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


    <!-- Kirjautumis- / rekisteröitymispopup -->
    <dialog
      id="auth-dialog"
      class="fixed top-[50%] left-[50%] m-0 translate-z-[-50%] translate-y-[-50%] translate-x-[-50%] w-[90%] max-w-sm rounded-3xl p-7 shadow-xl backdrop:bg-black/50 backdrop:backdrop-blur-sm dark:bg-gray-800 dark:text-gray-100 dark:backdrop:bg-black/70"
    >
      <div class="flex flex-col gap-4 text-center">
        <h2 id="auth-dialog-title" class="text-xl font-bold">
          Kirjaudu sisään
        </h2>
        <p id="auth-dialog-text" class="text-gray-600 dark:text-gray-300">
          Haluatko kirjautua sisään vai luoda uuden tunnuksen?
        </p>

        <a
          href="login.html"
          class="rounded-full bg-blue-600 px-6 py-3 text-white hover:bg-blue-500 active:bg-blue-700"
        >
          Kirjaudu
        </a>
        <a
          href="register.html"
          class="rounded-full bg-sky-200 px-6 py-3 text-blue-900 hover:bg-sky-300 active:bg-sky-400 dark:bg-sky-900 dark:text-sky-100 dark:hover:bg-sky-800 dark:active:bg-sky-700"
        >
          Rekisteröidy
        </a>
        <button
          type="button"
          id="auth-dialog-close"
          class="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          Peruuta
        </button>
      </div>
    </dialog>
  `;
    main.insertAdjacentHTML('beforebegin', headerHtml);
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
