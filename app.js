const apiKey = "0a50b95ad50615fb3d4f7f58eb07e9ed";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox =document.querySelector(".search input")
const searchBtn =document.querySelector(".search button")
const weatherIcon = document.querySelector(".weather-icon")
async function checkWeather(city)
{
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    if(response.status==404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none"; 
    }else{
        var data =await response.json();

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "clouds.png";
    }
    else if((data.weather[0].main == "Clear")){
        weatherIcon.src = "clear.png";
    }
    else if((data.weather[0].main == "rain")){
        weatherIcon.src = "rain.png";
    }
    else if((data.weather[0].main == "Drizzle")){
        weatherIcon.src = "drizzle.png";
    }
    else if((data.weather[0].main == "Mist")){
        weatherIcon.src = "mist.png";
    }
    else if((data.weather[0].main == "Snow")){
        weatherIcon.src = "snow.png";
    }
    
    document.querySelector(".weather").style.display="block";
    document.querySelector(".error").style.display = "none";
    }
    
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
})

const animationDiv = document.querySelector(".animation");

function setWeatherAnimation(weather){
    animationDiv.innerHTML = ""; // remove old animation

    if(weather == "Rain" || weather == "Drizzle"){
        for(let i=0; i<50; i++){
            const drop = document.createElement("div");
            drop.classList.add("rain-drop");
            drop.style.left = Math.random() * 100 + "%";
            drop.style.animationDelay = Math.random() + "s";
            animationDiv.appendChild(drop);
        }
    }
    else if(weather == "Snow"){
        for(let i=0; i<50; i++){
            const flake = document.createElement("div");
            flake.classList.add("snowflake");
            flake.style.left = Math.random() * 100 + "%";
            flake.style.animationDelay = Math.random()*5 + "s";
            animationDiv.appendChild(flake);
        }
    }
    // Add other animations if needed
}
