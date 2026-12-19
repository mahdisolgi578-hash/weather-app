const cities = [
  {
    name: "تهران، تهران",
    latitude: 35.6892,
    longitude: 51.389,
  },
  {
    name: "شیراز، فارس",
    latitude: 29.5918,
    longitude: 52.5837,
  },
];

async function getWeather(selectedCity) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7`;

  let data;

  loading.style.display = "block";

  errorMessage.textContent = "";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("خطا در دریافت اطلاعات آب و هوا");
    }

    data = await response.json();

    const currentInfo = getWeatherInfo(data.current.weather_code);

    const currentWeather = {
      temp: data.current.temperature_2m,
      description: currentInfo.description,
      max: data.daily.temperature_2m_max[0],
      min: data.daily.temperature_2m_min[0],
    };

    weatherIcon.src = "./images/" + currentInfo.icon;

    renderCurrent(currentWeather);
    const forecast = [];

    for (let i = 0; i < data.daily.time.length; i++) {
      const weatherInfo = getWeatherInfo(data.daily.weather_code[i]);

      const date = new Date(data.daily.time[i]);

      const dayName = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
      }).format(date);

      const day = {
        max: data.daily.temperature_2m_max[i],
        min: data.daily.temperature_2m_min[i],
        icon: weatherInfo.icon,
        day: dayName,
      };

      forecast.push(day);
    }

    renderForecast(forecast);

    const date = new Date(data.daily.time[0]);

    const dayName = new Intl.DateTimeFormat("fa-IR", {
      weekday : "long",
      day : "numeric",
      month : "long"
    }).format(date);

    dailyDate.textContent = dayName;

  } catch (error) {
    errorMessage.textContent = error.message;
    return;
  } finally {
    loading.style.display = "none";
  }
}

function getWeatherInfo(weatherCode) {
  if (weatherCode === 0) {
    return {
      description: "آسمان صاف",
      icon: "Sun.svg",
    };
  } else if (weatherCode === 3) {
    return {
      description: "ابری",
      icon: "Sun-cloud.svg",
    };
  } else if (weatherCode === 61) {
    return {
      description: "باران ملایم",
      icon: "mid-rain.svg",
    };
  } else if (weatherCode === 2) {
    return {
      description: "نیمه ابری",
      icon: "Sun-cloud.svg",
    };
  } else if (weatherCode === 80) {
    return {
      description: "رگبار باران",
      icon: "angled.svg"
    };
  } else if (weatherCode === 1) {
    return {
      description: "آفتابی",
      icon: "Sun.svg",
    };
  } else if (weatherCode === 63) {
    return {
      description: "باران متوسط",
      icon: "mid-rain.svg",
    };
  } else if (weatherCode === 95) {
    return {
      description: "رعد و برق",
      icon: "zap.svg",
    };
  } else {
    return {
      description: "وضعیت نامشخص",
      icon: "Cloud.svg",
    };
  }
}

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

const loading = document.querySelector("#loading");

const errorMessage = document.querySelector("#error-message");

const dailyDate = document.querySelector(".date");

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

    cityName.textContent = selectedCity.name;

    getWeather(selectedCity);

    cityList.classList.remove("show");
  });
}

getWeather(cities[0]);
