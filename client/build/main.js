"use strict";

const authDialog = document.getElementById('auth-dialog');

if (authDialog) {
  const authTitle = document.getElementById('auth-dialog-title');
  const authText = document.getElementById('auth-dialog-text');

  const DEFAULT_TITLE = authTitle.textContent;
  const DEFAULT_TEXT = authText.textContent;

  document.querySelectorAll('[data-auth-trigger]').forEach((el) => {
    el.addEventListener('click', (e) => {
      // jos käyttäjä on kirjautunut, nappi/linkki toimii normaalisti
      if (localStorage.getItem('token')) return;

      e.preventDefault();

      // oma viesti napille, muuten oletusteksti
      authTitle.textContent = el.dataset.authTitle ?? DEFAULT_TITLE;
      authText.textContent = el.dataset.authText ?? DEFAULT_TEXT;

      authDialog.showModal();
    });
  });

  document.getElementById('auth-dialog-close')
    .addEventListener('click', () => authDialog.close());

  // sulje klikkaamalla dialogin ulkopuolelle
  authDialog.addEventListener('click', (e) => {
    if (e.target === authDialog) authDialog.close();
  });

  // palauta oletusteksti, kun dialogi sulkeutuu
  authDialog.addEventListener('close', () => {
    authTitle.textContent = DEFAULT_TITLE;
    authText.textContent = DEFAULT_TEXT;
  });
}
