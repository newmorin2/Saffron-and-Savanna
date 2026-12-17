import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faClock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
function Contact(){
    return(
        <div className="py-5 px-5 contact-bg contact-section ">
            <div className="px-5">
                <p className="contact-small-title">CONTACT</p>
                <h3 className="mb-4  contact-title">Karibu,come say hello</h3>
                <p className="mb-5">Questions about a table, a catering order or your last visit? <br /> Send us a note and we will get back to you.</p>
            </div>

            <div className="row g-4 ">
                <div className="col-12 col-md-5 px-5">
                    <div className="d-flex flex-column gap-3">
                        <div className="card h-100 contact-cards p-4">
                            <h4 className="contact-text">
                                <FontAwesomeIcon icon={faLocationDot} className="me-2" />
                                Find Us
                            </h4>
                            <p className="text-muted">Our location and menu live on Instagram.</p>
                        </div>
                        <div className="card h-100 contact-cards p-4">
                            <h4 className="contact-text">
                                <FontAwesomeIcon icon={faEnvelope} className="me-2" />
                                Say hello
                            </h4>
                            <p className="text-muted">Use the form and a member of the team will reply to your email.</p>
                        </div>
                        <div className="card h-100 contact-cards p-4">
                            <h4 className="contact-text">
                                <FontAwesomeIcon icon={faClock} className="me-2" />
                                Opening Hours
                            </h4>
                            <p className="text-muted">7:00 AM – 12:00 AM <br /> Every day of the week</p>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-md-6">
                        <form action="#" className="form-control contact-form">

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    className="form-control form-input-area"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input 
                                    type="email" 
                                    id="email"
                                    className="form-control form-input-area"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label">Phone (optional)</label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    className="form-control form-input-area"
                                    placeholder="+254"
                                />
                            </div>

                            <div className="mb-4">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea 
                                    id="message"
                                    className="form-control form-input-area"
                                    rows="5"
                                    placeholder="Tell us how we can help"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn contact-btn">
                                Send Message →
                            </button>
                        </form>
                </div>
            </div>
        </div>
    )
}
export default Contact