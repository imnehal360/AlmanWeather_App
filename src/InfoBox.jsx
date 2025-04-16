import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';

import './InfoBox.css';

export default function InfoBox({info}){
     const RAIN_URL = "https://media.istockphoto.com/id/683973882/photo/bluured-photo-of-indian-road-traffic-during-rain.webp?a=1&b=1&s=612x612&w=0&k=20&c=Ay-hP9TyiyosHbYQZecDxfUsmV2bQaRRO3BTFkUX25U=";
     const HOT_URL = "https://media.istockphoto.com/id/690016920/photo/woman-suffers-from-heat-of-strong-sunlight-blur-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=Vd0X6Ocr2XywZ8S4PNYegckExGLUHNI8l6dAbTBnVfU=";
     const COLD_URL = "https://plus.unsplash.com/premium_photo-1668792545129-72d876248c1b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHZlcnklMjBjb2xkJTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";
    return (
        <div className="InfoBox">
            <br></br>
            <div className="CardContainer">
            <Card sx={{ maxWidth: 345 }}>
            <CardMedia
                sx={{ height: 140 }}
                image={info.humidity > 80 ? RAIN_URL:info.temp > 15 ? HOT_URL : COLD_URL}
                title="green iguana"
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                {info.city}{info.humidity > 80 ? <ThunderstormIcon />:info.temp > 15 ?< SunnyIcon />: <AcUnitIcon />}
                </Typography>
                <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
                  <p>Temprature : {info.temp}&deg;C</p>
                  <p>Humidity : {info.humidity}</p>
                  <p>Temp Maximum : {info.tempMax}&deg;C</p>
                  <p>Temp Maximum : {info.tempMin}&deg;C</p>
                  <p>
                    Weather can be described as <i><b>{info.weather}</b></i> and it feels like {info.feelsLike}&deg;C
                  </p>
                </Typography>
            </CardContent>
            </Card>
            </div>
        </div>
    );
}