const cities = [
  {
    name: "تهران،تهران",
    latitude: 35.6892,
    longitude: 51.389,
  },
  {
    name: "شیراز، فارس",
    latitude: 29.5918,
    longitude: 52.5837,
  },
  {
    name: "شیروان،خراسان شمالی",
    latitude: 37.3964,
    longitude: 57.9304,
  },
  {
    name: "شیرگاه،مازندران",
    latitude: 36.29953,
    longitude: 52.88651,
  },
  {
    name: "شیرود،مازندران",
    latitude: 36.845,
    longitude: 50.78944,
  },
];

// Elements

const cityList = document.querySelector("#city-list");

const cityOptions = document.querySelectorAll(".city-option");

const forecastList = document.querySelector("#forecast-list");

const weatherIcon = document.querySelector("#icon");

const loading = document.querySelector("#loading");

const errorMessage = document.querySelector("#error-message");

const dailyDate = document.querySelector(".date");

const citySearch = document.querySelector("#city-search");

const overlay = document.querySelector(".overlay");

let weatherData = null;

async function getWeather(selectedCity) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7`;

  loading.style.display = "block";

  errorMessage.textContent = "";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات آب و هوا");
    }

    weatherData = await response.json();

    const currentInfo = getWeatherInfo(
      weatherData.current.weather_code,
      currentTheme
    );

    const currentWeather = {
      temp: weatherData.current.temperature_2m,
      description: currentInfo.description,
      max: weatherData.daily.temperature_2m_max[0],
      min: weatherData.daily.temperature_2m_min[0],
    };

    updateWeatherIcons(weatherData, currentTheme);

    renderCurrent(currentWeather);
    const forecast = [];

    for (let i = 1; i < weatherData.daily.time.length; i++) {
      const weatherInfo = getWeatherInfo(
        weatherData.daily.weather_code[i],
        currentTheme
      );

      const date = new Date(weatherData.daily.time[i]);

      const dayName = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
      }).format(date);

      const day = {
        max: weatherData.daily.temperature_2m_max[i],
        min: weatherData.daily.temperature_2m_min[i],
        icon: weatherInfo.icon,
        day: dayName,
      };

      forecast.push(day);
    }

    renderForecast(forecast);

    const date = new Date(weatherData.daily.time[0]);

    const dayName = new Intl.DateTimeFormat("fa-IR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(date);

    dailyDate.textContent = dayName;
  } catch (error) {
    console.error(error);
    errorMessage.textContent = error.message;
    return;
  } finally {
    loading.style.display = "none";
  }
}

function getWeatherInfo(weatherCode, theme) {
  if (weatherCode === 0) {
    return {
      description: "آسمان صاف",
      icon: theme === "night" ? "moon.svg" : "sun.svg",
    };
  } else if (weatherCode === 3) {
    return {
      description: "کاملا ابری",
      icon: theme === "night" ? "moon-cloud.svg" : "cloud.svg",
    };
  } else if (weatherCode === 61) {
    return {
      description: "باران خفیف",
      icon: theme === "night" ? "moon-cloud-little-rain.svg" : "mid-rain.svg",
    };
  } else if (weatherCode === 2) {
    return {
      description: "نیمه ابری",
      icon: theme === "night" ? "moon-cloud.svg" : "sun-cloud.svg",
    };
  } else if (weatherCode === 80) {
    return {
      description: "رگبار باران",
      icon: theme === "night" ? "moon-cloud-angled rain.svg" : "angled.svg",
    };
  } else if (weatherCode === 1) {
    return {
      description: "آفتابی",
      icon: theme === "night" ? "moon.svg" : "sun.svg",
    };
  } else if (weatherCode === 63) {
    return {
      description: "باران متوسط",
      icon:
        theme === "night" ? "moon-cloud-mid-rain.svg" : "cloud-mid-rain.svg",
    };
  } else if (weatherCode === 95) {
    return {
      description: "رعد و برق",
      icon: theme === "night" ? "moon-cloud-zap.svg" : "zap.svg",
    };
  } else {
    return {
      description: "وضعیت نامشخص",
      icon: theme === "night" ? "Moon.svg" : "Sun.svg",
    };
  }
}

function getTheme(hour) {
  if (hour >= 6 && hour < 18) {
    return "day";
  } else {
    return "night";
  }
}

function applyTheme(theme) {
  if (theme === "day") {
    document.body.classList.remove("night");
    document.body.classList.add("day");
  } else {
    document.body.classList.remove("day");
    document.body.classList.add("night");
  }
}

function updateTheme() {
  const now = new Date();

  const hour = now.getHours();

  const theme = getTheme(hour);

  applyTheme(theme);

  return theme;
}

let currentTheme = updateTheme();

setInterval(() => {
  currentTheme = updateTheme();
  if (weatherData) {
    updateWeatherIcons(weatherData, currentTheme);
  }
}, 60000);

const savedCityName = localStorage.getItem("city");

let selectedCity = cities.find((city) => city.name === savedCityName);

if (!selectedCity) {
  selectedCity = cities[0];
}

citySearch.value = selectedCity.name;

getWeather(selectedCity);

function updateWeatherIcons(weatherData, theme) {
  const currentInfo = getWeatherInfo(weatherData.current.weather_code, theme);

  weatherIcon.src = "./images/" + currentInfo.icon;

  for (let i = 0; i < forecastList.children.length; i++) {
    const weatherCode = weatherData.daily.weather_code[i + 1];
    const weatherInfo = getWeatherInfo(weatherCode, theme);
    const dayIcon = forecastList.children[i].querySelector("img");

    const imagePath = "./images/" + weatherInfo.icon;

    dayIcon.src = imagePath;
  }
}

function renderCurrent(weather) {
  for (const fieldName of Object.keys(weather)) {
    const value = weather[fieldName].toLocaleString("fa-IR");

    document.querySelector("#" + fieldName).textContent = value;
  }
}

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
function selectCity(cityIndex) {
  const selectedCity = cities[cityIndex];

  localStorage.setItem("city", selectedCity.name);
  citySearch.value = selectedCity.name;

  getWeather(selectedCity);

  cityList.classList.remove("show");
  overlay.style.display = "none"
}

citySearch.addEventListener("click", function () {
  if (!cityList.classList.contains("show")) {
    citySearch.value = "";
    cityList.classList.add("show");
    overlay.style.display = "block";

    for (const option of cityOptions) {
      option.style.display = "flex";
    }
  }
});

for (const option of cityOptions) {
  option.addEventListener("click", function () {
    selectCity(Number(option.dataset.cityIndex));
  });
}

citySearch.addEventListener("input", function () {
  const searchValue = citySearch.value.trim();

  for (const option of cityOptions) {
    const city = option.textContent;

    if (city.includes(searchValue)) {
      option.style.display = "flex";
    } else {
      option.style.display = "none";
    }
  }
});

document.addEventListener("click", function (event) {
  if (!citySearch.contains(event.target) && !cityList.contains(event.target)) {
    cityList.classList.remove("show");
    overlay.style.display = "none"
  }
});

citySearch.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const firstCity = Array.from(cityOptions).find((option) => {
      return option.style.display === "flex";
    });
    if (firstCity) {
      selectCity(Number(firstCity.dataset.cityIndex));
    }
  }
});
