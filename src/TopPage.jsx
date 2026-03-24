import DarkModeIcon from "./assets/dark_mode.svg?react"
import LightModeIcon from "./assets/light_mode.svg?react"

function TopPage ({darkMode, setDarkMode}) {
return (
    <div className= {darkMode ? "topPage-container lm-backgroundSides lm-shadow" : "topPage-container dm-backgroundSides dm-shadow" }>
        <h1 className={darkMode ? "topPage-header__title lm-letter" : "topPage-header__title dm-letter"}>Where is the world?</h1>
        <div className="topPage-header__mode" onClick={() => setDarkMode(!darkMode)}>
            <DarkModeIcon className={darkMode ? "lm-letter" : "dm-letter hidden"}></DarkModeIcon>
            <p className={darkMode ? "lm-letter" : "dm-letter hidden"}>Dark mode</p>
            <LightModeIcon className={darkMode ? "lm-letter hidden" : "dm-letter"}></LightModeIcon>
            <p className={darkMode ? "lm-letter hidden" : "dm-letter"}>Light mode</p>

            
        </div>
    </div>
)
}

export default TopPage

