// items.js এর তালিকা থেকে মেনু কার্ড তৈরি করা হচ্ছে
function renderMenu() {
  const menuContainer = document.getElementById("menu");

  menuItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "item";

    const messengerLink = `https://m.me/${contactInfo.facebookUsername}`;
    const whatsappLink = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(item.orderText)}`;

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-info">
        <h3>${item.name}</h3>
        <p class="price">${item.price}</p>
        <a class="order-btn msg" href="${messengerLink}" target="_blank">মেসেঞ্জারে অর্ডার</a>
        <a class="order-btn wa" href="${whatsappLink}" target="_blank">হোয়াটসঅ্যাপ</a>
      </div>
    `;

    menuContainer.appendChild(card);
  });
}

renderMenu();
