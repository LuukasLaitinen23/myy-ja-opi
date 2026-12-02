(function () {
  const form = document.getElementById("register-form");
  const username = document.getElementById("username");
  const password = document.getElementById("password");
  const usernameRules = document.getElementById("username-rules");
  const passwordRules = document.getElementById("password-rules");
  const usernameCount = document.getElementById("username-count");
  const passwordCount = document.getElementById("password-count");
  const toggleButton = document.getElementById("toggle-password");

  const USERNAME_MIN = 2;
  const PASSWORD_MIN = 8;
  const GREEN = "#16a34a";
  const GREY = "#6b7280";

  // Rivi muuttuu vihreäksi kun ehto täyttyy, muuten harmaa
  function setRule(list, rule, ok) {
    const li = list.querySelector('[data-rule="' + rule + '"]');
    li.style.color = ok ? GREEN : GREY;
    li.style.fontWeight = ok ? "600" : "400";
  }

  function checkUsername() {
    const length = username.value.trim().length;
    usernameCount.textContent = length;
    const ok = length >= USERNAME_MIN;
    setRule(usernameRules, "length", ok);
    return ok;
  }

  function checkPassword() {
    const value = password.value;
    passwordCount.textContent = value.length;

    const lengthOk = value.length >= PASSWORD_MIN;
    const upperOk = /[A-ZÅÄÖ]/.test(value);
    const numberOk = /[0-9]/.test(value);

    setRule(passwordRules, "length", lengthOk);
    setRule(passwordRules, "upper", upperOk);
    setRule(passwordRules, "number", numberOk);

    return lengthOk && upperOk && numberOk;
  }

  // Tarkistus kirjoittaessa
  username.addEventListener("input", checkUsername);
  password.addEventListener("input", checkPassword);

  // Näytä/piilota salasana
  toggleButton.addEventListener("click", function () {
    const hidden = password.type === "password";
    password.type = hidden ? "text" : "password";
    toggleButton.setAttribute("aria-label", hidden ? "Piilota salasana" : "Näytä salasana");
    toggleButton.innerHTML = hidden
      ? '<i class="fa-solid fa-eye-slash"></i>'
      : '<i class="fa-solid fa-eye"></i>';
  });

  // Tarkistus lähetettäessä
  form.addEventListener("submit", function (e) {
    const usernameOk = checkUsername();
    const passwordOk = checkPassword();

    if (!usernameOk || !passwordOk) {
      e.preventDefault();
      return;
    }

    // Tarkistaa muut pakolliset kentät (sähköposti, etunimi, sukunimi)
    if (!form.checkValidity()) {
      e.preventDefault();
      form.reportValidity();
      return;
    }

  });

  console.log("register.js ladattu");
})();