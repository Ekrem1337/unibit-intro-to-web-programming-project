const prices = [
  120000, 85000, 95000, 145000, 75000, 135000, 110000, 65000, 155000, 125000,
  55000, 45000, 32000, 90000, 48000, 35000, 100000, 70000, 115000, 80000, 78000,
  130000, 125000, 180000, 220000, 140000, 105000,
];

const priceElements = document.querySelectorAll(".car-price");

priceElements.forEach((element, index) => {
  element.textContent = `${prices[index].toLocaleString("fr-FR")}€`;
});
