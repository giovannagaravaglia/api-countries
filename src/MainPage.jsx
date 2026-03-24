import { useState } from "react"
import CountrySquare from "./CountrySquare"
import { useEffect } from "react"
import SearchIcon from "./assets/search-icon.svg?react"
import ArrowDown from "./assets/arrowDown.svg?react"


function MainPage ({countriesList, setCountrySelected, darkMode}){

    const [contSelected, setContSelected] = useState ('')

    const [countrySearched, setCountrySearched] = useState ('')

    const [list, setList] = useState ()

    const [filterOn, setFilterOn] = useState (false)

    const search = (e) =>{
        setCountrySearched (e.target.value)
    }

    const selectionOfCont = (e) =>{
        setContSelected (e.target.value)
        setFilterOn (false)

    }

    const filterOptionClass = [
        "filterOption", 
        filterOn ? "" : "hidden",
        filterOn && (darkMode ? "lm-backgroundSides lm-letter" : "dm-backgroundSides dm-letter")
    ].filter(Boolean).join(" ")

    const filteredCountries = contSelected === ''
    ? countriesList.filter (country => country.name.toLowerCase().includes (countrySearched.toLowerCase()) )
    : countriesList.filter (country => (contSelected === country.region &&  country.name.toLowerCase().includes (countrySearched.toLowerCase()) ))


   
    

  

    return (
        <div className={darkMode ? "mainContainer lm-backgroundMain" : "mainContainer dm-backgroundMain"}>

            <div className="filterAndSearchContainer">
                <div className={darkMode ? "searchContainer lm-backgroundSides lm-shadow" : "searchContainer dm-backgroundSides dm-shadow"}>
                    <SearchIcon className={darkMode ? "searchIcon lm-letter" : "searchIcon dm-letter"}></SearchIcon>
                    <input className={darkMode ? "searchInput" : "searchInput dm-backgroundSides dm-letter"} type="text" value={countrySearched} onChange ={search}  placeholder="Search for a country..." />
                </div>

                <div className="filterContainer">

                    <div className={darkMode ? "filterTitle lm-backgroundSides lm-shadow" : "filterTitle dm-backgroundSides dm-letter dm-shadow"} onClick={() => setFilterOn(!filterOn)}>
                        {
                            contSelected ?
                            <p>{contSelected}</p> :
                            <p>Filter by Region</p>

                        }
                        <ArrowDown className={darkMode ? "lm-letter" : "dm-letter"}></ArrowDown>
                    </div>


                    <div className={filterOptionClass}>
                        <label  htmlFor="region">
                            <input id="region" type="radio" name="region" value="" onChange={(e) => selectionOfCont (e)} />All
                        </label>

                        <label  htmlFor="region-africa">
                            <input id="region-africa" type="radio" name="region" value="Africa" onChange={(e) => selectionOfCont (e)} />Africa
                        </label>
                        <label  htmlFor="region-americas">
                            <input id="region-americas" type="radio" name="region" value="Americas" onChange={(e) => selectionOfCont (e)}/>America
                        </label>
                        <label  htmlFor="region-asia">
                            <input id="region-asia" type="radio" name="region" value="Asia" onChange={(e) => selectionOfCont (e)}/>Asia
                        </label>
                        <label  htmlFor="region-europe">
                            <input id="region-europe" type="radio" name="region" value="Europe" onChange={(e) => selectionOfCont (e)}/>Europe
                        </label>
                        <label  htmlFor="region-oceania">
                            <input id="region-oceania" type="radio" name="region" value="Oceania" onChange={(e) => selectionOfCont (e)}/>Oceania
                        </label>
                    </div>
                </div>
            </div>
           

            <div className="mainPage-bottom">
                  
                    {

                     countrySearched.length > 0 && filteredCountries.length === 0 ?

                     <p className={darkMode ? "nothingFound lm-letter" : "nothingFound dm-letter"}>Nothing found</p>

                    : <CountrySquare darkMode={darkMode} countriesList={countriesList} contSelected={contSelected} setCountrySelected={setCountrySelected} countrySearched={countrySearched} filteredCountries={filteredCountries}></CountrySquare> 
                    }
                    
                    
            </div>
        </div>
    )
}

export default MainPage