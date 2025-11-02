import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import cloud from './assets/cloud.jpg'
import './App.css'
import Weather from '../src/Component/Weather'

function App() {
  const [icon,setIcon] = useState()
  const [temp,setTemp] = useState()
  const [city,setCity] = useState('')
  const [country,setCountry] = useState('')
  const [des,setdes] = useState()
  // const [text,setText] = useState()

  const ref = useRef()



const handlekeydown =  (e)=>{
  if(e.key == "Enter"){
      let val = ref.current.value
      // setText(val)
      console.log(val)
      search(val)
  }
    
  }
  const search =  async(cityname)=>{
    let apikey = "9836a459f02dbf67cfc938f1b85b01a8"
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${apikey}&units=metric`

    
    // console.log("Hiii"+data)

    try{
      let res = await fetch(url)
      let data = await res.json()
      console.log(data)

      if(data.cod === "200" ){
        alert(data.message || "City not found")

      }
      setdes(data.weather[0].description)
      setTemp(data.main.temp)
      setCity(data.name)
      setCountry(data.sys.country)
      setIcon(data.weather[0].icon)
      
      console.log("description "+ des)
      console.log("icon " + icon)

    }
    catch(e){
      alert('city not found')
    }
    
  }


  // async function search(){
  //   let apiKey = "3495009cc5d49ef6bc6cdef7ad99bdcf"
  //   let url = `https://api.openweathermap.org/data/2.5/weather?q=${}&appid=${apiKey}&units=metric`

  // }
  // const handle = (e)=>{
  //   setText(e.target.value)

  // }
  


  

  return (
    <>
    <div className="container">
      <h1 style={{textAlign:'center'}}>Weather Finding App</h1>
      <div className="input-container">
        <input type="text" className='city' /*onChange={handle}*/ ref={ref}  placeholder='search your city' onKeyDown={handlekeydown} />
        {/* <button onClick={handlekeydown}>click</button> */}

    </div>
          <Weather temp={temp} city={city} country={country} descript={des} Icon={icon}/>

    </div>
      
    </>
  )
}

export default App
