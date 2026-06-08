let user = [];

async function memuatUser() {
  try {
    const response = await fetch("../script/user.json");
    if (!response.ok) {
      throw new Error("Gagal memuat data user");
    }
    user = await response.json();
  } catch (error) {
    console.error("ERROR saat memuat data user:", error);
  }
}
memuatUser();

async function Login(event) {
  if (event) event.preventDefault();
  if (user.length === 0) {
    await memuatUser();
  }
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  for (let i = 0; i < user.length; i++) {
    if (user[i].email === email && user[i].password === password) {
      sessionStorage.setItem("nama", user[i].nama);
      window.location.href = "home.html";
      return;
    }
  }

  alert("Email atau password salah. Silakan coba lagi.");
}
