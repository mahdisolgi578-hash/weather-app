const cities = [
  {
    name: "تهران، تهران",
    latitude: 35.6892,
    longitude: 51.3890
  },
  {
    name: "شیراز، فارس",
    latitude: 29.5918,
    longitude: 52.5837
  }
];

async function getWeather(selectedCity) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}`;
}
 getWeather(cities[1]);




const cityButton = document.querySelector("#city-button");

const cityList = document.querySelector("#city-list");

const cityName = document.querySelector(".city-name");

const cityOptions = document.querySelectorAll(".city-option");

const forecastList = document.querySelector("#forecast-list");

const weatherIcon = document.querySelector("#icon");

function renderForecast(forecast) {
  forecastList.textContent = "";

  for (const day of forecast) {
    const row = document.createElement("li");
    row.classList.add("forecast-row");

    const dayName = document.createElement("span");
    dayName.textContent = day.day;

    const dayIcon = document.createElement("img");
    dayIcon.src = "./images/" + day.icon;
    dayIcon.alt = "weather icon";
    dayIcon.classList.add("forecast-icon");

    const min = document.createElement("span");
    min.textContent = `${day.min.toLocaleString("fa-IR")}°حداقل`;

    const max = document.createElement("span");
    max.textContent = `${day.max.toLocaleString("fa-IR")}°حداکثر`;

    row.appendChild(dayName);
    row.appendChild(dayIcon);
    row.appendChild(max);
    row.appendChild(min);

    forecastList.appendChild(row);
  }
}

cityButton.addEventListener("click", function () {
  cityList.classList.toggle("show");
});

for (const option of cityOptions) {
  option.addEventListener("click", function () {
    const cityIndex = Number(option.dataset.cityIndex);

    const selectedCity = cities[cityIndex];

    weatherIcon.src = "./images/" + selectedCity.currentIcon;

    cityName.textContent = selectedCity.name;

    renderCurrent(selectedCity.currentWeather);

    renderForecast(selectedCity.forecast);

    cityList.classList.remove("show");
  });
}

cityName.textContent = cities[0].name;

renderCurrent(cities[0].currentWeather);

renderForecast(cities[0].forecast);
 
weatherIcon.src = "./images/" + cities[0].currentIcon;
