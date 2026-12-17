import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCookieBite, faFireFlameCurved, faMugHot, faWheatAwn } from "@fortawesome/free-solid-svg-icons";
import ScrollReveal from "./ScrollReveal";

function MenuHighlights(){
    return(
        <ScrollReveal >
        <div className="py-5 px-5 menuHighlights-bg">
            <div className="container">

                <p className="menu-high-small-title">MENU HIGHLIGHTS</p>
                <h2 className="menuHighlights-title">From the oven, the <br />pot and the grill</h2>

                <div className="row g-4 mt-4">
                <div className="col-12 col-md-6 food">
                    <div className="card menuHighlights-card h-100 p-2">
                        <img src={`${import.meta.env.BASE_URL}images/pita-2.jpeg`} alt="image of pita bread" 
                        className="img-fluid" style={{maxHeight:'600px'}}/>
                        <p className="mt-4 px-4 text-muted">
                            <FontAwesomeIcon icon={faWheatAwn} className="me-2" />
                            BAKERY
                        </p>
                        <h4 className="px-4 card-text">Manakish zaatar</h4>
                        <p className="px-4 text-muted">Flatbread straight from the oven, brushed with zaatar and olive oil.</p>
                    </div>
                </div>
                <div className="col-12 col-md-5 food">
                    <div className="card menuHighlights-card h-100 p-2">
                        <img src={`${import.meta.env.BASE_URL}images/coffee.jpg`} alt="image of coffee" 
                        className="img-fluid" style={{maxHeight:'600px'}}/>
                        <p className="mt-4 px-4 text-muted">
                            <FontAwesomeIcon icon={faMugHot} className="me-2" />
                            COFFEE
                        </p>
                        <h4 className="px-4 card-text">Cardamom Coffee</h4>
                        <p className="px-4 text-muted">Slow-brewed and spiced the way the Lebanese kitchen has always made it.</p>
                    </div>
                </div>
                <div className="col-12 col-md-5 food">
                    <div className="card menuHighlights-card h-100 p-2">
                        <img src={`${import.meta.env.BASE_URL}images/baklava.jpg`} alt="food- on-a-table" 
                        className="img-fluid" style={{maxHeight:'600px'}}/>
                        <p className="mt-4 px-4 text-muted">
                            <FontAwesomeIcon icon={faCookieBite} className="me-2" />
                            SWEETS
                        </p>
                        <h4 className="px-4 card-text">Morning Bakes</h4>
                        <p className="px-4 text-muted">Sweet and buttery pastries for a slow start, baked fresh every morning.</p>
                    </div>
                </div>
                <div className="col-12 col-md-6 food">
                    <div className="card menuHighlights-card h-100 p-2">
                        <img src={`${import.meta.env.BASE_URL}images/lebanese-meat.jpg`} alt="food- on-a-table" 
                        className="img-fluid" style={{maxHeight:'600px'}}/>
                        <p className="mt-4 px-4 text-muted">
                            <FontAwesomeIcon icon={faFireFlameCurved} className="me-2" />
                            GRILL
                        </p>
                        <h4 className="px-4 card-text">Charcoal Grill</h4>
                        <p className=" px-4 text-muted">Smoky, salted and made for sharing, cooked over charcoal the way both countries agree on.</p>
                    </div>
                </div>
                
                <a href="#menu" className="btn menuHighlights-btn">See the full menu</a>
                </div>
            </div>
            
            <div className="image-divider mt-4">
                <p className="image-divider-text">Sahtein. <br /> <span>Chakula kitamu.</span></p>
            </div>
        </div>
        </ScrollReveal>
    )
}
export default MenuHighlights