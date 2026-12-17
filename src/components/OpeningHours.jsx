import ScrollReveal from "./ScrollReveal"

function OpeningHours(){
    return(
        <div className="py-5 px-5 openingHours-bg text-white">
            <ScrollReveal >
                <div className="row g-4 align-items-center">
                    <div className="col-12 col-md-6 px-5 ">
                        <p className="opening-small-title">OPENING HOURS</p>
                        <h2 className="openingHours-title">Open from first light <br /> to midnight, every day</h2>
                        <h3 className="mt-4">7:00AM - 12:00AM</h3>
                    </div>
                    <div className="col-12 col-md-6 openingHours-text mt-5">
                        <p>MORNING</p>
                        <h5>Manakish, coffee & pastries</h5>
                        <hr />
                        <p>AFTERNOON</p>
                        <h5>Mezze & Grills</h5>
                        <hr />
                        <p>EVENING</p>
                        <h5>Shared plates & sweets</h5>
                    <hr />
                    </div>
                </div>
            </ScrollReveal>
        </div>
    )   
}
export default OpeningHours