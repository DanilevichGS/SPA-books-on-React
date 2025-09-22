import { memo } from "react"
import "./switch.css"

const Switch = memo(function Switch({onChange, value}) {
        
        return(
            <label className="switch-wrapper">
                <input className="input" type="checkbox" checked={value} onChange={onChange}/>
                <span className="switch"/>
            </label>
        )
    }
)
export default Switch