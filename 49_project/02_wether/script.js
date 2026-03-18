                                // select the elements(DOM)

const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const date = document.getElementById("date");
const historyList = document.getElementById("historyList");

                                //oop Wether class

class wether {
    constructor(city){
        this.city=city;
    }

async fetchWether(){
    let apikey = "3c78c8b1d393bfdc315ac36fecb0d2df";

    //baseURL ? parameter1=value1 & parameter2=value2

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${this.city}&appid=${apikey}&units=metric`;

    let res = await fetch(url);
    let data = await res.json();
    return data;
}
}

                                //Display weather

function displayWeather(data){

    cityName.textContent = "City: " + data.name;
    temp.textContent = "Temp: " + data.main.temp + "°C";
    humidity.textContent = "Humidity: " + data.main.humidity + "%";
    wind.textContent = "Wind: " + data.wind.speed + " km/h";
    date.textContent = "Date: " + new Date().toLocaleString();

}  

                                //local Storage
            
let history = JSON.parse(localStorage.getItem("cities")) || [];

function saveCity(city){
    history.push(city);
    localStorage.setItem("cities",JSON.stringify(history));
    renderHistory();
};

                                //Render Search History

function renderHistory(){
    historyList.innerHTML="";
    history.forEach(city=>{
        let li = document.createElement("li");
        li.textContent = city;
        li.addEventListener("click",()=>{
            loadWeather(city);
        });
    historyList.appendChild(li);
    });
}

                                //Load Weather

async function loadWeather(city){
    try{
        let weather = new wether(city);
        let data = await weather.fetchWether();
        displayWeather(data);
    }
    catch(error){
        alert("City not found")
    }
}

                                //Search Button Event

btn.addEventListener("click",()=>{
    let city = input.value.trim();

    if(city===""){
        alert("Enter a valid city");
        return;
    }

    loadWeather(city);
    saveCity(city);
    input.value="";

});

                                //load history on page start  

renderHistory();