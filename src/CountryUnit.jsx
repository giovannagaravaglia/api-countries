import { useState } from "react"

function CountryUnit ({countrySelected}) {

    const [country, setCountry] = useState ('')

    return (
        <div className="countryUnitContainer">
            <div className="backButton">
                <p>[seta para esquerda]</p>
                <p>Back</p>
            </div>


        </div>
    )
}