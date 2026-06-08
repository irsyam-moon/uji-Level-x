const namaUser = sessionStorage.getItem("nama");
if (namaUser) {
  const el = document.getElementById("nama");
  if (el) el.innerText = `Selamat datang ${namaUser} di I-Sell`;
}

function Logout() {
  sessionStorage.clear();
  window.location.href = "index.html";
}
