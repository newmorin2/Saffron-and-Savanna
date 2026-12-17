import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faClock, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

function Contact(){
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [phone,setPhone] = useState('')
    const [message,setMessage] = useState('')
    const [successMessage,setSuccessMessage] = useState('')
    const [errorMessage,setErrorMessage] = useState('')
    const [loading,setLoading] = useState(false)

    async function formSubmit(event){
        event.preventDefault()
        setSuccessMessage('')
        setErrorMessage('')

        if(name.trim() === '' || email.trim() === '' || message.trim() === ''){
            setErrorMessage('Please complete all required fields.')
            return
        }
        setLoading(true)

        try {
            const response = await fetch('https://formspree.io/f/mdezdvpj', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    message
                })
            })

            if(response.ok){
                setSuccessMessage('Thank you! Your message has been sent successfully.')
                setName('')
                setEmail('')
                setPhone('')
                setMessage('')
            } else {
                setErrorMessage('Something went wrong. Please try again.')
            }

        } catch(error) {
            setErrorMessage('Unable to submit your message. Please try again.')
        } finally {
            setLoading(false)
        }
    }
    return(
        <ScrollReveal >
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
                        <form action="#" className="form-control contact-form" onSubmit={formSubmit}>

                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    value={name}
                                    onChange={(event)=>setName(event.target.value)}
                                    className="form-control form-input-area"
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input 
                                    type="email" 
                                    id="email"
                                    value={email}
                                    onChange={(event)=>setEmail(event.target.value)}
                                    className="form-control form-input-area"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="phone" className="form-label">Phone (optional)</label>
                                <input 
                                    type="tel" 
                                    id="phone"
                                    value={phone}
                                    onChange={(event)=>setPhone(event.target.value)}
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
                                    value={message}
                                    onChange={(event)=>setMessage(event.target.value)}
                                    placeholder="Tell us how we can help"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn contact-btn" disabled={loading}>
                                {loading ? 'Sending...' : 'Send Message →'}
                            </button>
                            {successMessage && <p className="text-success">{successMessage}</p>}
                            {errorMessage && <p className="text-danger"></p>}
                        </form>
                </div>
            </div>
        </div>
        </ScrollReveal>
    )
}
export default Contact