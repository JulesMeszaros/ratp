import ligne2 from '../icons/ratp/lines_indices/metro_2_couleur_RVB.png'
import metro_icon from '../icons/ratp/metro_icon.svg'
import ratpi_logo from '../icons/ratpi-logo.svg'

export default function Itineraire(){
    return(
        <div id="itineraire-body">
            <div id="voyage">
                <p>Pigalle ------ Anvers</p>
            </div>

            <div id="itineraire">
                Itineraire
            </div>

            <div id="panneaux">
                
                <Siel />

                <div id="prochains-trains" className="panneau">

                </div>

            </div>
        </div>
    )
}

function Siel () {
    return(
        <div id="siel" className="panneau">
            <div className="panneau-header">
                <div className="panneau-header-ligne">
                    <img className="siel-icon" src={metro_icon} alt="ligne" />
                    <img className="siel-icon" src={ligne2} alt="ligne" />
                </div>
                <div className="panneau-header-heure">
                    <h2>13:30</h2>
                </div>
            </div>
            <div className="panneau-content">
                <div className="siel-train-1">
                    2
                </div>
                <div className="siel-train-2">
                    3
                </div>
            </div>
            <div className="panneau-footer">
                <span id="siel-footer-color"></span>
                
            </div>
        </div>
    )
}