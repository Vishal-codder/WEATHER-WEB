const url = "a74efa8e4f675097995f57287f248243";
const form = document.querySelector(".search_form")
const cityInput = document.querySelector("#city");
//const searchButton=document.querySelector("#submit");
const card = document.querySelector(".weather_info");
form.addEventListener("submit", async (evt) => {
    evt.preventDefault();
    const city = cityInput.value;
    if (city) {
        try {
            const response = await getWeatherData(city);
            dispalyWeatherInfo(response);
        }
        catch (error) {
            console.error(error);
            error_message(error);
        }
    }
    else {
        error_message("Please enter a city name");
        return;
    }
});
function error_message(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.innerHTML = message;
    errorDisplay.classList.add("error_message");
    card.innerHTML = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}

async function getWeatherData(city) {
    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${url}&units=metric`;
    const response = await fetch(apiurl);

    if (!response.ok) {
        throw new Error("city not found");
    }
    const data = await response.json();
    console.log(data);
    return data;
}
function dispalyWeatherInfo(data) {
    const { name: city, main: { temp, humidity }, weather: [{ description, id }] } = data;
    card.innerHTML = "";
    card.style.display = "flex";
    const city_name = document.createElement("h2");
    const temperature_dispaly = document.createElement("p");
    const humidity_display = document.createElement("p");
    const description_display = document.createElement("p");
    const weather_icon = document.createElement("p");

    city_name.innerHTML = city;
    temperature_dispaly.innerHTML = `Temperature: ${temp}°C`;
    humidity_display.innerHTML = `Humidity: ${humidity}%`;
    description_display.innerHTML = `Description: ${description}`;
    weather_icon.innerHTML = getEmojiFunction(id);

    city_name.classList.add("city_name");
    temperature_dispaly.classList.add("temperature_display");
    humidity_display.classList.add("humidity_display");
    description_display.classList.add("description_display");
    weather_icon.classList.add("weather_icon");

    card.appendChild(city_name);
    card.appendChild(temperature_dispaly);
    card.appendChild(humidity_display);
    card.appendChild(description_display);
    card.appendChild(weather_icon);
}
function getEmojiFunction(id) {
    if (id >= 200 && id < 300) {
        return "🌩️";
    }
    else if (id >= 300 && id < 400) {
        return "🌧️";
    }
    else if (id >= 500 && id < 600) {
        return "🌧️";
    }
    else if (id >= 600 && id < 700) {
        return "❄️";
    }
    else if (id >= 700 && id < 800) {
        return "🌫️";
    }
    else if (id === 800) return "☀️"; // Clear
    else if (id === 801) return "🌤️"; // Few clouds
    else if (id === 802) return "⛅";  // Scattered clouds
    else if (id === 803) return "🌥️"; // Broken clouds
    else if (id === 804) return "☁️"; // Overcast clouds
    else {
        return "❓";}
    }