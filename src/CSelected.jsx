import { getName } from "i18n-iso-countries"
import countries from "i18n-iso-countries"
import enLocale from "i18n-iso-countries/langs/en.json";
import ArrowLeft from "./assets/arrow_left.svg?react"
import { use, useState, useEffect } from "react";

function CSelected ({countriesList, countrySelected, setCountrySelected, darkMode}) {


    const country = countriesList.find ((country) => country.name === countrySelected)

    let document = countries.registerLocale(enLocale);

    const countryBorder = (border) =>{
        return getName(border, "en")
    }

    const [borderList, setBorderList] =  useState()

    useEffect(()=>{

        if(!country?.borders) return

        const names = country.borders.map (countryBorder =>{
           
            const countryName = countriesList.find ((countryList) => countryBorder === countryList.alpha3Code)

            return countryName.name
        })
        
        
        setBorderList(names)
    }, [countrySelected], [])

    

    return (
        <div className={darkMode ? "countrySelected-container lm-backgroundMain" : "countrySelected-container dm-backgroundMain"}>

        <div className={darkMode ? "backButton lm-backgroundSides lm-letter" : "backButton dm-backgroundSides dm-letter dm-shadow"} onClick={() => setCountrySelected('')}>
            <ArrowLeft className={darkMode ? "lm-fill" : "dm-fill"}></ArrowLeft>
            <p>Back</p>
        </div>

        <div className="countryInformation">
            <div className="countryInformation-flag">
                <img src={country.flag} onClick={()=>console.log(borderList)} alt="" />
            </div>

            <div className="countryInformation-data">
                <div className={darkMode ? "informationData-noBorder lm-letter" : "informationData-noBorder dm-letter"}>
                    <div className="informationData-top">
                        <p className="informationData-name">{country.name}</p> 
                        <p className="informationData-rest"><strong>Native name:</strong> {country.nativeName}</p>
                        <p className="informationData-rest"><strong>Population:</strong> {country.population.toLocaleString('us-EN')}</p>
                        <p className="informationData-rest"><strong>Region:</strong> {country.region}</p>
                        <p className="informationData-rest"><strong>Sub Region:</strong> {country.subregion}</p>
                        <p className="informationData-rest"><strong>Capital:</strong> {country.capital}</p>
                    </div>

                    <div className="informationData-bottom">
                        <p className="informationData-rest"><strong>Top Level Domain:</strong> {country.topLevelDomain}</p>
                        <p className="informationData-rest"><strong>Currencies:</strong> {country.currencies?.[0]?.name || "Not specified"}</p>
                        <p className="informationData-rest"><strong>Languages:</strong> {country.languages[0].name}</p>
                    </div>
                </div>

                <div className={darkMode ? "countryBorder lm-letter" : "countryBorder dm-letter"}>
                    <p className="countryBorder-title"><strong>Border Countries:</strong></p>
                    <div className="countryBorder-list">
                       {
                        borderList?.map(border =>{
                            return (
                                <p className={darkMode ? "lm-backgroundSides lm-shadow" : "dm-backgroundSides dm-shadow"} onClick={() => setCountrySelected(border)}>{border}</p>
                            )
                        }) || "Not specified"
                       }
                    </div>
                </div>
            </div>

        </div>

        </div>
    )
}

export default CSelected