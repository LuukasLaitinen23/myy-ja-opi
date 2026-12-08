const year = new Date().getFullYear();
const isLoggedIn = Boolean(window.localStorage.getItem('token'));

// Kirjaudu- ja Rekisteröidy-linkit näytetään vain kirjautumattomalle
const authLinks = isLoggedIn
  ? ''
  : `
        <a href="login.html" class="hover:underline">Kirjaudu</a>
        <a href="register.html" class="hover:underline">Rekisteröidy</a>`;

const sellItem = !isLoggedIn
  ? ''
  : `
<a href="upload.html" class="hover:underline">Myy tuote</a>
`;

const footerHtml = `
  <footer id="site-footer" class="mt-auto w-full bg-blue-600 text-white">
    <div class="flex w-full flex-col items-center gap-2 px-4 py-3 pb-24 md:flex-row md:justify-between md:gap-6 md:pb-3">

      <a href="index.html" class="flex items-center">
        <img src="public/myy-ja-opi-logo.png" alt="Myy ja Opi" class="h-7 w-auto" />
      </a>

      <nav class="flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-medium" aria-label="Alatunniste">
        <a href="index.html" class="hover:underline">Etusivu</a>
        ${sellItem}${authLinks}
      </nav>

      <p class="text-xs text-blue-100">&copy; ${year} Myy ja Opi</p>
    </div>
  </footer>`;

if (!document.getElementById('site-footer')) {
  document.body.insertAdjacentHTML('beforeend', footerHtml);
}
