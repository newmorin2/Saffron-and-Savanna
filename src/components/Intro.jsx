import ScrollReveal from "./ScrollReveal"

function Intro(){
    return(
        <div className="py-5 pt-5 px-5 text-white intro-bg">
            <ScrollReveal >
                <div className="container">
                    <p className="intro-small-title">CEDAR MEETS ACACIA</p>
                    <h2 className="intro-title">Where the Mediterranean  <br />meets the savannah</h2>
                    <p className="mt-3 mb-5">Our owner brought Lebanon's kitchen to Kenya. The result is a menu that doesn't <br />choose sides: it sits them down together.</p>
                    
                    <div className="divider"></div>

                    <div className="row g-4 align-items-center">
                    <div className="col-12 col-md-4">
                        <div className="card h-100 intro-cards shadow-sm p-4">
                            <p>Lebanon</p>
                            <h4 className="card-text">Zaatar & Olive oil</h4>
                            <p className="intro-text">meets</p>
                            <p>Kenya</p>
                            <h4 className="card-text">Chai masala & milk</h4>
                            <p className="text-muted">The first thing in the oven and the first thing in the pot. Mornings start slow here.</p>
                        </div>
                    </div>
                    <div className="col-12 col-md-4">
                        <div className="card h-100 intro-cards shadow-sm p-4">
                            <p>Lebanon</p>
                            <h4 className="card-text">Hummus & tabbouleh</h4>
                            <p className="intro-text">meets</p>
                            <p>Kenya</p>
                            <h4 className="card-text">Kachumbari & sukuma</h4>
                            <p className="text-muted">Bright, green and fresh. Different roots, the same love for a table of small plates.</p>
                        </div>
                    </div>
                    <div className="col-12 col-md-4">
                        <div className="card h-100 intro-cards shadow-sm p-4">
                            <p>Lebanon</p>
                            <h4 className="card-text">Grills on the charcoal</h4>
                            <p className="intro-text">meets</p>
                            <p>Kenya</p>
                            <h4 className="card-text">Nyama choma spirit</h4>
                            <p className="text-muted">Smoke, salt and sharing. Meat cooked the way both countries agree on.</p>
                        </div>
                    </div>
                </div>
                </div>
            </ScrollReveal>
        </div>
    )
}
export default Intro