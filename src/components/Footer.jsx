import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";

function Footer(){
    return(
        <div className="py-5 px-md-5 px-5 text-white footer-bg">
            <div className="container-fluid">

                <div className="row g-4">
                    <div className="col-12 col-sm-6 col-lg-3 footer-column">
                        <h2>Saffron & Savanna</h2>
                        <p>Open every day, 7:00 AM to midnight.</p>
                        <p>Restaurant · Coffee · Bakery</p>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3 footer-column">
                        <h5>EXPLORE</h5>
                        <ul className="footer-links">
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#OurStory">Our Story</a></li>
                            <li><a href="#visit">Visit us</a></li>
                        </ul>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3 footer-column">
                        <h5>OPEN DAILY</h5>
                        <p>7:00 AM – 12:00 AM</p>
                        <p>Restaurant · Coffee · Bakery</p>
                    </div>
                    <div className="col-12 col-sm-6 col-lg-3 footer-column">
                        <h5>FIND US</h5>
                        <p>
                            <FontAwesomeIcon icon={faLocationDot} className="me-2" />
                            Kenya
                        </p>
                        <p>
                            <FontAwesomeIcon icon={faInstagram} className="me-2" />
                            Instagram @saffron&savanna
                        </p>
                    </div>
                    <hr className="footer-divider mt-5" />
                    <div className="text-center mt-4">
                        <p className="mb-0">© 2026 Saffron & Savanna. All rights reserved.</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
export default Footer