import axios from "axios"
import { useState } from "react"

function Weather() {
    const [city, setcity] = useState("")

    const [weather, setWeather] = useState("")
    const [temp, setTempt] = useState("")
    const [desc, setDesc] = useState("")

    function handleCity(evt) {
        setcity(evt.target.value)

    }

    function getWeather() {
        var WeatherData = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=db9523b9e38dabaf8c7e7ae5ecd8da08`)

        WeatherData.then(function (success) {
            console.log(success.data)
            setWeather(success.data.weather[0].main)
            setDesc(success.data.weather[0].description)
            setTempt(success.data.main.temp)
        })

    }


    return (
        <div className="bg-black p-20">
            <div className="bg-green-500 p-10  rounded-md text-center">
                <h1 className="text-3xl font-medium">Weather Report🌦️</h1>
                <p className="font-bold">I can give you a weather report about your city!</p>
                <input onChange={handleCity} type="text" className="border border-black rounded-md mt-2 p-1" placeholder="Enter your city" /> <br />
                <button onClick={getWeather} className="bg-black text-white font-medium p-2 mt-3">Get Report🔍</button>

                <div className="mt-1 p-2 flex flex-col gap-5 items-center">
                    <div className="border border-black p-3 bg-rose-300 sm:w-[80%] 
                  md:w-[60%] 
                  lg:w-[30%]">
                        <h1 className="text-2xl"><b>Weather☀️:</b>{weather}</h1>
                    </div>
                    <div className="border border-black p-3 bg-rose-300 sm:w-[80%] 
                  md:w-[60%] 
                  lg:w-[30%]">
                        <h1 className="text-2xl"><b>Temperature🌡️:</b>{temp}</h1>
                    </div>
                    <div className="border border-black p-3 bg-rose-300 sm:w-[80%] 
                  md:w-[60%] 
                  lg:w-[30%]">
                        <h1 className="text-2xl"><b>Description📝:</b>{desc}</h1>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Weather