const currentWeather = {
  temp: 18 ,
  description: "باران ملایم",
  max: 21,
  min: 17,
};
const fields = ["temp", "description", "max", "min"];
function renderCurrent(weather) {
    
  for (const fieldName of fields) {
    const value = weather[fieldName].toLocaleString("fa-IR");
    document.querySelector("#" + fieldName).textContent = value;
  }
}
renderCurrent(currentWeather);
