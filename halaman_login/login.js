const USERNAME_BENAR = "Kelas1b";
const PASSWORD_BENAR = "Kodokkoding";
const MAKS_PERCOBAAN = 3;
const DURASI_COOLDOWN_DETIK = 15;

const form = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const groupUsername = document.getElementById("group-username");
const groupPassword = document.getElementById("group-password");
const errorUsername = document.getElementById("error-username");
const errorPassword = document.getElementById("error-password");
const statusMessage = document.getElementById("status-message");
const btnLogin = document.getElementById("btn-login");

let percobaanGagal = 0;
let sisaCooldown = 0;
let intervalCooldown = null;

function bersihkanError() {
  groupUsername.classList.remove("is-error");
  groupPassword.classList.remove("is-error");
  errorUsername.textContent = "";
  errorPassword.textContent = "";
  statusMessage.textContent = "";
  statusMessage.classList.remove("is-success");
}

function setStatusCooldown(aktif) {
  usernameInput.disabled = aktif;
  passwordInput.disabled = aktif;
  btnLogin.disabled = aktif;
}

function mulaiCooldown() {
  sisaCooldown = DURASI_COOLDOWN_DETIK;
  setStatusCooldown(true);
  statusMessage.classList.remove("is-success");
  statusMessage.textContent = `Terlalu banyak percobaan gagal (3x). Coba lagi dalam ${sisaCooldown} detik.`;

  clearInterval(intervalCooldown);
  intervalCooldown = setInterval(() => {
    sisaCooldown -= 1;

    if (sisaCooldown > 0) {
      statusMessage.textContent = `Terlalu banyak percobaan gagal (3x). Coba lagi dalam ${sisaCooldown} detik.`;
    } else {
      clearInterval(intervalCooldown);
      percobaanGagal = 0;
      setStatusCooldown(false);
      bersihkanError();
      statusMessage.textContent = "Cooldown selesai. Silakan coba login kembali.";
    }
  }, 1000);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (sisaCooldown > 0) {
    return;
  }

  bersihkanError();

  const inputUser = usernameInput.value.trim();
  const inputPass = passwordInput.value;

  const userValid = inputUser === USERNAME_BENAR;
  const passValid = inputPass === PASSWORD_BENAR;

  if (userValid && passValid) {
    percobaanGagal = 0;
    statusMessage.classList.add("is-success");
    statusMessage.textContent = "Login berhasil! Selamat datang di kelas 1B.";
    form.reset();
    return;
  }

  percobaanGagal += 1;

  if (!userValid) {
    groupUsername.classList.add("is-error");
    errorUsername.textContent = "Username tidak sesuai.";
  }

  if (!passValid) {
    groupPassword.classList.add("is-error");
    errorPassword.textContent = "Password tidak sesuai.";
  }

  if (percobaanGagal >= MAKS_PERCOBAAN) {
    mulaiCooldown();
  } else {
    const sisaPercobaan = MAKS_PERCOBAAN - percobaanGagal;
    statusMessage.textContent = `Login gagal (${percobaanGagal}/${MAKS_PERCOBAAN}). Sisa percobaan: ${sisaPercobaan}x.`;
  }
});