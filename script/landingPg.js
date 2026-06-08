const api = "/script/item.json";
let products = [];

fetch(api)
  .then((respon) => respon.json())
  .then((data) => {
    console.log(data);
    products = data;
    let hasil = "";
    data.forEach((element) => {
      const { name, price, category, image, id } = element;
      const priceNumber = Number(price) || 0;
      const formattedPrice =
        "Rp " +
        priceNumber.toLocaleString("id-ID", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
      hasil += `  
    
      <a href="/view/detail2.html?id=${id}"
       class="bg-white rounded-xl border-none shadow-sm p-4 flex flex-col justify-between
          hover:shadow-lg hover:scale-105 transform transition-all duration-300">
        <!-- IMAGE -->
          <div class="h-36 flex items-center justify-center overflow-hidden rounded-lg">
            <img 
              src="${element.image}" 
              alt="${element.name}"
              class="h-32 object-contain rounded-lg"/>
          </div>
        
        
        <!-- CATEGORY -->
        <p class="text-gray-400 text-xs text-center mt-3 uppercase tracking-[0.2em]">
          ${category}</p>

        <!-- TITLE -->
          <h2 class="text-center font-semibold text-base mt-2 line-clamp-2 min-h-[3rem]">
            ${name}
          </h2>
        

        <!-- PRICE -->
        <h3 class="text-black font-bold text-2xl text-center mt-4">
          ${formattedPrice}
        </h3>

       <!-- BUTTON -->
        <div class="mt-4 flex gap-2">
            <button
              class="flex-1 bg-gray-300 hover:bg-gray-400 text-black text-center py-2 rounded-lg text-sm font-semibold transition"
            >
              Detail
            </button>

        </div>

      </a>

    
        `;
    });
    document.getElementById("container").innerHTML = hasil;
  });
