const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const detailContainer = document.getElementById("detail");

fetch("/script/item.json")
  .then((res) => res.json())
  .then((items) => {
    const product = items.find((item) => String(item.id) === String(id));

    if (!product) {
      detailContainer.innerHTML = `<p>Produk tidak ditemukan</p>`;
      return;
    }

    const priceNumber = Number(product.price) || 0;
    const formattedPrice = `Rp ${priceNumber.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    detailContainer.innerHTML = `
      <section class="rounded-[32px] bg-white p-6 shadow-xl ring-1 ring-slate-200 sm:p-10">
        <div class="space-y-8 lg:grid lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:gap-10 lg:space-y-0">
          <div class="rounded-lg bg-slate-50 p-5 sm:p-6 overflow-hidden">
            <img src="${product.image}" alt="${product.name}" class="mx-auto block max-h-[420px] w-full object-cover rounded-lg" />
          </div>

          <div class="space-y-6">
            <div class="rounded-3xl bg-slate-950 p-6 text-white shadow-sm ">
              <p class="text-xs uppercase tracking-[0.35em] text-gray-400">${product.category}</p>
              <h1 class="mt-3 text-3xl font-semibold leading-tight">${product.name}</h1>
              <p class="mt-4 text-sm text-slate-300 leading-relaxed">${product.description}</p>
            </div>

            <div class="rounded-3xl bg-slate-950 p-5 text-white">
              <p class="text-sm text-slate-400">Harga</p>
              <p class="mt-3 text-2xl font-semibold">${formattedPrice}</p>
            </div>

            <div class="rounded-3xl bg-slate-100 p-4 text-center">
              <p class="text-sm text-slate-500">Kategori</p>
              <p class="mt-2 text-lg font-semibold text-slate-900">${product.category}</p>
            </div>

            <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button onclick="keranjang(${product.id})" class="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto">Tambah ke keranjang</button>
              <a href="/view/home.html" class="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 sm:w-auto">Kembali ke katalog</a>
            </div>
          </div>
        </div>
      </section>
    `;

    rekomendasi(items, product.category, product.id);
  });

function rekomendasi(items, category, currentId) {
  const container = document.getElementById("rekomendasi");
  if (!container) return;

  let hasil = "";

  items
    .filter((item) => item.category === category && item.id !== currentId)
    .slice(0, 4)
    .forEach((item) => {
      hasil += `
        <a href="/view/detail2.html?id=${item.id}" class="bg-white p-7 rounded shadow items-center text-center hover:shadow-lg hover:scale-105 transform transition-all duration-300">
          <img src="${item.image}" class="h-32 mx-auto object-contain rounded-lg" alt="${item.name}">
          <h3 class="mt-2 font-semibold">${item.name}</h3>
          <p class="text-slate-700">Rp ${Number(item.price).toLocaleString()}</p>
        </a>
      `;
    });

  container.innerHTML =
    hasil || '<p class="text-slate-500">Tidak ada rekomendasi</p>';
}
