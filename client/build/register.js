import {logUserIn} from './authentication';
import {registerUser} from './user';

const form = document.getElementById('register-form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const email = document.getElementById('email');
const emailError = document.getElementById('email-error');
const usernameRules = document.getElementById('username-rules');
const passwordRules = document.getElementById('password-rules');
const usernameCount = document.getElementById('username-count');
const passwordCount = document.getElementById('password-count');
const toggleButton = document.getElementById('toggle-password');

const USERNAME_MIN = 2;
const PASSWORD_MIN = 8;
const GREEN = '#16a34a';
const GREY = '#6b7280';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.(com|fi)$/i;

const token = window.localStorage.getItem('token');

// Rivi muuttuu vihreäksi kun ehto täyttyy, muuten harmaa
function setRule(list, rule, ok) {
  const li = list.querySelector('[data-rule="' + rule + '"]');
  li.style.color = ok ? GREEN : GREY;
  li.style.fontWeight = ok ? '600' : '400';
}

function checkUsername() {
  const length = username.value.trim().length;
  usernameCount.textContent = length;
  const ok = length >= USERNAME_MIN;
  setRule(usernameRules, 'length', ok);
  return ok;
}

function checkPassword() {
  const value = password.value;
  passwordCount.textContent = value.length;

  const lengthOk = value.length >= PASSWORD_MIN;
  const upperOk = /[A-ZÅÄÖ]/.test(value);
  const numberOk = /[0-9]/.test(value);

  setRule(passwordRules, 'length', lengthOk);
  setRule(passwordRules, 'upper', upperOk);
  setRule(passwordRules, 'number', numberOk);

  return lengthOk && upperOk && numberOk;
}

// Sähköposti: virhe kentän alla ja punainen reunus
function checkEmail() {
  const value = email.value.trim();
  let message = '';

  if (value === '') {
    message = 'Sähköposti on pakollinen.';
  } else if (!EMAIL_PATTERN.test(value)) {
    message =
      'Anna sähköposti muodossa esimerkki@hfjdk.com tai esimerkki@hfjdk.fi';
  }

  emailError.textContent = message;
  emailError.hidden = message === '';
  email.classList.toggle('border-red-600', message !== '');
  email.classList.toggle('border-gray-300', message === '');

  return message === '';
}

// Tarkistus kirjoittaessa
username.addEventListener('input', checkUsername);
password.addEventListener('input', checkPassword);

// Sähköposti: tarkistus kun kentästä poistutaan,
// ja kirjoittaessa vasta kun virhe on jo näkyvissä
email.addEventListener('blur', checkEmail);
email.addEventListener('input', function () {
  if (!emailError.hidden) checkEmail();
});

// Näytä/piilota salasana
toggleButton.addEventListener('click', function () {
  const hidden = password.type === 'password';
  password.type = hidden ? 'text' : 'password';
  toggleButton.setAttribute(
    'aria-label',
    hidden ? 'Piilota salasana' : 'Näytä salasana'
  );
  toggleButton.innerHTML = hidden
    ? '<i class="fa-solid fa-eye-slash"></i>'
    : '<i class="fa-solid fa-eye"></i>';
});

// Tarkistus lähetettäessä
form.addEventListener('submit', async function (e) {
  e.preventDefault();
  // Ajetaan kaikki, jotta kaikki virheet näkyvät kerralla
  const usernameOk = checkUsername();
  const passwordOk = checkPassword();
  const emailOk = checkEmail();

  if (!usernameOk || !passwordOk || !emailOk) {
    if (!usernameOk) username.focus();
    else if (!passwordOk) password.focus();
    else email.focus();
    return;
  }

  // Tarkistaa muut pakolliset kentät (etunimi, sukunimi)
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // make a formdata object
  const userForm = new FormData(form);

  // post register
  const user = await registerUser(userForm);

  // if successful, log user in
  if (user) {
    const login = await logUserIn();

    if (login) {
      localStorage.setItem('token', login.token);
      // return to index
      window.location.replace('index.html');
    }
  }
});

if (token) {
  form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Olet jo kirjautunut sisään!</p>`;
}
form.classList.remove('hidden');

console.log('register.js ladattu');
