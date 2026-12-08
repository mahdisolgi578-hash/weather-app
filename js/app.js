const currentWeather = {
  temp: 18 ,
  description: "باران ملایم",
  max: 21,
  min: 17,
};
function renderCurrent(weather) {
    
  for (const fieldName of Object.keys(weather)) {
    const value = weather[fieldName].toLocaleString("fa-IR");
    document.querySelector("#" + fieldName).textContent = value;
  }
}
renderCurrent(currentWeather);

const cities = [
  {name: "Tehran",weather: "sunny"},
  {name: "Shiraz", weather: "cloudy"}
]
let selectedCity = cities[0];
selectedCity = cities[1];
console.log(`${selectedCity.name}-${selectedCity.weather}`);
