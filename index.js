const category = document.getElementById("category");
const cars = document.getElementsByClassName("car-card");

const minPrice = document.getElementById("minPrice");
const maxPrice = document.getElementById("maxPrice");

const minPriceField = document.getElementById("valueForMinPrice");
const maxPriceField = document.getElementById("valueForMaxPrice");

minPriceField.textContent = `${minPrice.value} €`;
maxPriceField.textContent = `${maxPrice.value} €`;

const map = {
  all: "Всички",
  coupe: "Купе",
  sedan: "Седан",
  avant: "Комби",
  jeep: "Джип",
};

category.addEventListener("change", (event) => filterCars());
minPrice.addEventListener("change", (event) => filterCars());
maxPrice.addEventListener("change", (event) => filterCars());

function filterCars() {
  const selectedCategory = map[category.value];
  minPriceField.textContent = `${minPrice.value} €`;
  maxPriceField.textContent = `${maxPrice.value} €`;

  Array.from(cars).forEach((car) => {
    carPriceTxt = car.querySelector(".car-price").textContent;
    carPrice = Number(carPriceTxt.replace(/[^\d]/g, ""));
    console.log(carPrice);
    if (
      carPrice >= minPrice.value &&
      carPrice <= maxPrice.value &&
      (selectedCategory == car.querySelector(".car-type").textContent ||
        selectedCategory == "Всички")
    ) {
      console.log(car);
      car.hidden = false;
    } else {
      car.hidden = true;
    }
  });
}
