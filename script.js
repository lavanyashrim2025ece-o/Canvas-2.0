// Product Data
const gadgets = [
  {
   
    name: "iphone 17pro max",
    price: 60000,
    rating: 4.6,
    image: "https://img.etimg.com/thumb/width-420,height-315,imgsize-33166,resizemode-75,msid-123787495/news/international/us/more-iphone-17-pro-max-leaks-surface-no-black-color-model-this-year.jpg",
    description: "A premium smartphone with advanced camera and display."
  },
  {
    name: "HP Pavilion",
    price: 85000,
    rating: 4.8,
    image: "https://images-cdn.ubuy.co.in/64ccb2559d908f42222b598a-hp-pavilion-13-3-fhd-intel-core-i3.jpg",
    description: "High-performance laptop for professionals and creators."
  },
  {
    name: "Realme Buds T01",
    price: 5000,
    rating: 4.3,
    image: "https://m.media-amazon.com/images/I/61CZvHKtohL.jpg",
    description: "Compact earbuds with noise cancellation and long battery life."
  },
  {
    name: "Boat smartwatch",
    price: 12000,
    rating: 4.5,
    image: "https://www.boat-lifestyle.com/cdn/shop/files/LunarVista-FI_Black01.png?v=1694435378",
    description: "Stay connected and track fitness with this stylish smartwatch."
  },
  {
    name: "Zebronics",
    price: 3000,
    rating: 4.2,
    image: "https://www.jiomart.com/images/product/original/494495802/boat-stone-385-pro-portable-bluetooth-speaker-with-14-w-boat-signature-sound-rgb-led-design-12-hrs-playback-and-ipx5-splash-and-sweat-resistant-vibing-blue-digital-o494495802-p610061513-1-202410011932.jpeg?im=Resize=(420,420)",
    description: "Portable speaker with deep bass and crystal-clear sound."
  }
];

// Display products
function displayProducts() {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  gadgets.forEach((gadget, index) => {
    container.innerHTML += `
      <div class="bg-white p-4 rounded-lg shadow-md border hover:shadow-lg transition">
        <img src="${gadget.image}" alt="${gadget.name}" class="w-full h-40 object-cover rounded">
        <h3 class="text-lg font-bold mt-3">${gadget.name}</h3>
        <p class="text-gray-700">Price: ₹${gadget.price}</p>
        <p class="text-gray-700">Rating: ⭐ ${gadget.rating}</p>
        <button onclick="viewDetails(${index})" class="mt-3 bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded">View Details</button>
      </div>
    `;
  });
}

// Sorting functions
function sortByPrice() {
  gadgets.sort((a, b) => a.price - b.price);
  displayProducts();
}

function sortByRating() {
  gadgets.sort((a, b) => b.rating - a.rating);
  displayProducts();
}

// View details
function viewDetails(index) {
  localStorage.setItem("selectedProduct", JSON.stringify(gadgets[index]));
  window.location.href = "product-details.html";
}

// Initialize
window.onload = displayProducts;
