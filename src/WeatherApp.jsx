import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from 'react';

export default function WeatherApp(){
    let [weatherInfo,setWeatherInfo] = useState({
            city:"WonderLand",
            feelsLike: 29.63,
            humidity: 26,
            temp: 31.23,
            tempMax: 31.23,
            tempMin: 31.23,
            weather: "clear sky"
        });

        let updateInfo = (newInfo)=>{
            setWeatherInfo(newInfo);
        }

    return (
        <div style={{textAlign:"center"}}>
            <h1>Weather App by Alman</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}