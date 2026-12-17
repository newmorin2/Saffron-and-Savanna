import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWheatAwn } from "@fortawesome/free-solid-svg-icons"
import ScrollReveal from "./ScrollReveal";

function OurStory(){
    return(
        <div id="#OurStory" className=" py-5 px-5 story-bg">
            <ScrollReveal >
                <div className="row px-0 px-md-3 px-lg-5">
                    <div className="col-12 col-md-6 story-image d-none d-md-block">
                        <img src={`${import.meta.env.BASE_URL}images/restaurant-image.jpg`} alt="food- on-a-table" 
                            className="img-fluid" style={{maxHeight:'600px'}}/>
                    </div>
                    <div className="col-12 col-md-6 story-text">
                        <p className="story-small-title">
                            <FontAwesomeIcon icon={faWheatAwn} className="me-2" />
                            OUR STORY
                        </p>
                        <h2 className="story-title">Bringing the family <br />table to Kenya</h2>
                        <p className="text-muted mt-4">Our owner grew up in Lebanon, where the day began in the kitchen. Before the street was awake, there was dough being pressed by hand, za'atar being rubbed into olive oil, and bread going into the oven so that everyone at the table could tear a piece and start talking.
                        <br /> <br />
                        That morning rhythm came to Kenya with them. The bakery still starts early, and the coffee is still made slowly, poured and shared rather than rushed. Stories is what happens when that kitchen meets the warmth and generosity of Kenyan hospitality.</p>
                        <q>Every plate is a story, and every guest is part of it.</q>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    )
}
export default OurStory