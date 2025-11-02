import React from 'react'
import { useState } from 'react'
import './weather.css'

const Weather = ({temp,city,country,descript,Icon,display}) => {
  

    

  return (
    <>
         {temp && (
          <div className='weathercontainer'>
          <img src={` https://openweathermap.org/img/wn/${Icon}@2x.png`} sizes='50x50' alt="image not found" />
        <div className="temp">Temperature: {temp} °C</div>
        <div className="loc">City: {city}</div>
        <div className="con">Country : {country}</div>  
        <div>Current Condition: {descript}</div>
        </div>
         )}
    

         
    </>
    )
}

export default Weather
