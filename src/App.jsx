import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TopPage from './TopPage'
import MainPage from './MainPage'
import CountrySquare from './CountrySquare'
import CSelected from './CSelected'
import data from '../data.json'
import countries from "i18n-iso-countries"
import enLocale from "i18n-iso-countries/langs/en.json";


function App() {
  const [count, setCount] = useState(0)
  const [countriesList,setCountriesList] = useState (data)

  const [countrySelected, setCountrySelected] = useState('')

  const [darkMode, setDarkMode] = useState(true)






  return (
    <div className='app-container'>
      <TopPage darkMode={darkMode} setDarkMode={setDarkMode}></TopPage>

    {
      countrySelected === ''
      ? <MainPage darkMode={darkMode} setCountrySelected={setCountrySelected} countriesList={countriesList}></MainPage>
      : <CSelected darkMode={darkMode} countriesList={countriesList} countrySelected={countrySelected} setCountrySelected={setCountrySelected}></CSelected>

    }

      
      
      

    </div>

  )
}

export default App
