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

//weatherInfo
const weatherInfo = (() => {
  const drizzle = {
    description: "نم‌نم باران",
    icon: {
      day: "cloud-hailstone.svg",
      night: "moon-cloud-hailstone.svg",
    },
  };

  const rain = {
    description: "باران",
    icon: {
      day: "cloud-mid-rain.svg",
      night: "moon-cloud-mid-rain.svg",
    },
  };

  const snow = {
    description: "برف",
    icon: {
      day: "cloud-snow.svg",
      night: "moon-cloud-snow.svg",
    },
  };

  const rainShowers = {
    description: "رگبار باران",
    icon: {
      day: "cloud-hailstone.svg",
      night: "moon-cloud-hailstone.svg",
    },
  };

  const snowShowers = {
    description: "رگبار برف",
    icon: {
      day: "cloud-hailstone.svg",
      night: "moon-cloud-hailstone.svg",
    },
  };

  return {
    0: {
      description: "آسمان صاف",
      icon: {
        day: "sun.svg",
        night: "moon.svg",
      },
    },
    1: {
      description: "عمدتاً صاف",
      icon: {
        day: "sun.svg",
        night: "moon.svg",
      },
    },
    2: {
      description: "نیمه ابری",
      icon: {
        day: "sun-cloud.svg",
        night: "moon-cloud.svg",
      },
    },
    3: {
      description: "کاملاً ابری",
      icon: {
        day: "cloud.svg",
        night: "moon-cloud.svg",
      },
    },
    45: {
      description: "مه",
      icon: {
        day: "cloud.svg",
        night: "moon-cloud.svg",
      },
    },
    48: {
      description: "مه همراه با رسوب یخ‌زده",
      icon: {
        day: "cloud-hailstone.svg",
        night: "moon-cloud-hailstone.svg",
      },
    },
    77: {
      description: "دانه‌های برف",
      icon: {
        day: "cloud-hailstone.svg",
        night: "moon-cloud-hailstone.svg",
      },
    },
    95: {
      description: "رعدوبرق",
      icon: {
        day: "zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    96: {
      description: "رعدوبرق همراه با تگرگ خفیف",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    99: {
      description: "رعدوبرق همراه با تگرگ شدید",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    56: {
      description: "نم نم باران یخ زده خفیف",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    57: {
      description: "نم نم باران یخ زده شدید",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    66: {
      description: "باران یخ زده خفیف",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },
    67: {
      description: "باران یخ زده شدید",
      icon: {
        day: "cloud-angled-rain-zap.svg",
        night: "moon-cloud-zap.svg",
      },
    },

    51: drizzle,
    53: drizzle,
    55: drizzle,

    61: rain,
    63: rain,
    65: rain,

    71: snow,
    73: snow,
    75: snow,

    80: rainShowers,
    81: rainShowers,
    82: rainShowers,

    85: snowShowers,
    86: snowShowers,
  };
})();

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

const topBar = document.querySelector(".top-bar");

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
    localStorage.setItem("city", selectedCity.name);
    citySearch.value = selectedCity.name;

    const currentInfo = getWeatherInfo(
      weatherData.current.weather_code,
      currentTheme
    );

    const currentWeather = {
      temp: Math.round(weatherData.current.temperature_2m),
      description: currentInfo.description,
      max: Math.round(weatherData.daily.temperature_2m_max[0]),
      min: Math.round(weatherData.daily.temperature_2m_min[0]),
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
        max: Math.round(weatherData.daily.temperature_2m_max[i]),
        min: Math.round(weatherData.daily.temperature_2m_min[i]),
        icon: weatherInfo.icon,
        description: weatherInfo.description,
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
  const info = weatherInfo[weatherCode] || {
    description: "وضعیت نامشخص",
    icon: {
      day: "sun.svg",
      night: "moon.svg",
    },
  };

  return {
    description: info.description,
    icon: info.icon[theme],
  };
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
  weatherIcon.alt = currentInfo.description;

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
    dayIcon.alt = day.description;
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

  getWeather(selectedCity);

  cityList.classList.remove("show");
  overlay.style.display = "none";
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
  if (!topBar.contains(event.target) && !cityList.contains(event.target)) {
    citySearch.value = localStorage.getItem("city");
    cityList.classList.remove("show");
    overlay.style.display = "none";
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
