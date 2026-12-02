"use strict";

const authDialog = document.getElementById('auth-dialog');

if (authDialog) {
  document.querySelectorAll('[data-auth-trigger]').forEach((el) => {
    el.addEventListener('click', (e) => {
      // jos käyttäjä on kirjautunut, linkki toimii normaalisti
      if (localStorage.getItem('token')) return;
      e.preventDefault();
      authDialog.showModal();
    });
  });

  document.getElementById('auth-dialog-close')
    .addEventListener('click', () => authDialog.close());

  // sulje klikkaamalla dialogin ulkopuolelle
  authDialog.addEventListener('click', (e) => {
    if (e.target === authDialog) authDialog.close();
  });
}