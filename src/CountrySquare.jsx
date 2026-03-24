import data from "../data.json"
import { useState } from "react"



function CountrySquare ({countriesList, contSelected, setCountrySelected, countrySearched, darkMode, filteredCountries}) {

    // const filteredCountries = contSelected === ''
    // ? countriesList.filter (country => country.name.toLowerCase().includes (countrySearched.toLowerCase()) )
    // : countriesList.filter (country => (contSelected === country.region &&  country.name.toLowerCase().includes (countrySearched.toLowerCase()) ))

    const selection = (country) =>{
        setCountrySelected (country)
    }
   

    return (
        <>
        {
           filteredCountries.map (country => {
                return (
                    <div className={darkMode ? "countrySquare-container lm-backgroundSides lm-letter lm-shadow" : "countrySquare-container dm-backgroundSides dm-letter dm-shadow"} onClick={() =>{selection (country.name)}}>
                        <img src={country.flags.png} alt="" />

                        <div className="countryInfo">
                            <p className="countryName">{country.name}</p>

                            <div className="countryInfo-bottom">
                                <p><strong>Population:</strong> {country.population.toLocaleString('en-us')}</p>
                                <p><strong>Region:</strong> {country.region}</p>
                                <p><strong>Capital:</strong> {country.capital}</p>
                            </div>
                        </div>

                    </div>
                )
            })
        }

        </>
    )
}

export default CountrySquare