const bagDrawer = document.querySelector(".bag-drawer");
const overlay = document.querySelector(".overlay");
const bagCount = document.querySelector("#bag-count");
const bagItems = document.querySelector(".bag-items");
const bag = [];

function setBag(open) {
  bagDrawer.classList.toggle("open", open);
  bagDrawer.setAttribute("aria-hidden", String(!open));
  overlay.classList.toggle("show", open);
}

document.querySelector("#bag-button").addEventListener("click", () => setBag(true));
document.querySelector("#close-bag").addEventListener("click", () => setBag(false));
overlay.addEventListener("click", () => setBag(false));

document.querySelector(".announcement button").addEventListener("click", (event) => {
  event.currentTarget.parentElement.remove();
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

const modal = document.querySelector(".quick-modal");
document.querySelectorAll(".product-image").forEach((button) => {
  button.addEventListener("click", () => {
    modal.querySelector("h2").textContent = button.dataset.name;
    modal.querySelector("strong").textContent = button.dataset.price;
    modal.showModal();
  });
});

document.querySelector(".close-modal").addEventListener("click", () => modal.close());
document.querySelector(".add-to-bag").addEventListener("click", () => {
  const name = modal.querySelector("h2").textContent;
  const price = modal.querySelector("strong").textContent;
  bag.push({ name, price });
  bagCount.textContent = bag.length;
  bagItems.innerHTML = bag.map((item) => `
    <div class="bag-item"><span>${item.name}</span><strong>${item.price}</strong></div>
  `).join("");
  modal.close();
  setBag(true);
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = document.querySelector(".form-message");
  message.textContent = "Thank you. Your private access is confirmed.";
  event.currentTarget.reset();
});
