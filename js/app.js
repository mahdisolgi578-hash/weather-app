const cities = [
  {
    name: "تهران، تهران",
    currentIcon : "angled.svg",
    currentWeather: {
      temp: 14,
      description: "باران ملایم",
      max: 21,
      min: 17,
    },

    forecast: [
      { day: "چهارشنبه", icon: "little-rain.svg", max: 18, min: 11 },
      { day: "پنجشنبه", icon: "cloud-rain.svg", max: 15, min: 10 },
      { day: "جمعه", icon: "zap.svg", max: 13, min: 7 },
      { day: "شنبه", icon: "angled.svg", max: 9, min: 5 },
      { day: "یکشنبه", icon: "mid-rain.svg", max: 14, min: 10 },
      { day: "دوشنبه", icon: "sun-cloud.svg", max: 20, min: 12 },
    ],
  },

  {
    name: "شیراز، فارس",
    currentIcon:"Sun-cloud.svg",

    currentWeather: {
      temp: 5,
      description: "ابری",
      max: 6,
      min: 2,
    },

    forecast: [
      { day: "چهارشنبه", icon: "Sun-fast-wind.svg", max: 12, min: 8 },
      { day: "پنجشنبه", icon: "Sun-cloud-big-rain.svg", max: 11, min: 2 },
      { day: "جمعه", icon: "mid-rain.svg", max: 12, min: 5 },
      { day: "شنبه", icon: "Sun-cloud-big-rain.svg", max: 16, min: 6 },
      { day: "یکشنبه", icon: "mid-rain.svg", max: 14, min: 7 },
      { day: "دوشنبه", icon: "Sun.svg", max: 15, min: 10 },
    ],
  },
];

function renderCurrent(weather) {
  for (const fieldName of Object.keys(weather)) {
    const value = weather[fieldName].toLocaleString("fa-IR");

    document.querySelector("#" + fieldName).textContent = value;
  }
}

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
