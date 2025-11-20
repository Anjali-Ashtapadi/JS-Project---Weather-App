let temperatureInput = document.querySelector('.js-input-temp');
let tempList = [];
let message = document.querySelector('.show-high-temp');
let cityInput = document.querySelector('.js-input-city');

function renderaddedTemp() {
  if (tempList.length === 0) {
    message.innerHTML = "<p>No temperature data added yet</p>";
    return;
  }

  let maxtemp = tempList[0];

  for (let i = 0; i < tempList.length; i++) {
    if (tempList[i].temp > maxtemp.temp) {
      maxtemp = tempList[i];
    }
  }

  message.innerHTML =
    `<p>Today's Highest temperature is ${maxtemp.temp}°C in the City ${maxtemp.city}</p>`;
  
  message.classList.add('new-style');
}

function addTemp() {
  let tempRaw = temperatureInput.value.trim();
  let city = cityInput.value.trim();
  const cityPattern = /^[A-Za-z\s]+$/;

  if (tempRaw === "" || city === "") {
    alert("Please enter both city and temperature");
    return;
  } else if(!cityPattern.test(city)){
    alert("City name must contain only letters and spaces");
    return;
  }
 if (city.length < 2 || city.length > 20) {
  alert("City name must be between 2 and 20 characters.");
  return;
}

  let tempValue = Number(tempRaw);
   if (tempValue < -50 || tempValue > 60) {
  alert("Temperature must be between -50°C and 60°C.");
  return;
}
if (tempValue < -50 || tempValue > 60) {
    alert("Temperature must be between -50°C and 60°C.");
    return;
  }

  // Duplicate city check
  const exists = tempList.some(item => item.city.toLowerCase() === city.toLowerCase());
  if (exists) {
    alert("Temperature for this city is already added.");
    return;
  }


  if (isNaN(tempValue)) {
    alert("Temperature must be a number.");
    return;
  }

  tempList.push({ city: city, temp: tempValue });

  let list = `<p>City: ${city} - ${tempValue} °C</p>`;
  document.querySelector('.temp').innerHTML += list;
  document.querySelector('.temp').classList.add('add-style');

  temperatureInput.value = "";
  cityInput.value = "";
}
