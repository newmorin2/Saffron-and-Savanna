function Hero(){
    return(
        <div id="#home" className="container py-4 px-5 mt-5">
            <div className="row align-items-center">
                <div className="col-12 col-md-6 hero-text">
                    <p>RESTAURANT · BAKERY · COFFEE · 8AM TO MIDNIGHT </p>
                    <h2 className="display-4">Two <br /> homelands. <br /> <span className="hero-title">
                      One table.</span>
                    </h2>
                    <p className="mt-4 text-muted">Fresh-baked manakish from the oven, cardamom coffee, mezze made to share, and the warmth of a Beirut kitchen, served with Kenyan hospitality from sunrise until midnight.</p>
                    <button className="btn mt-3 cta-btn">Explore the menu</button>
                </div>
                <div className="col-12 col-md-6 description">
                    <img src={`${import.meta.env.BASE_URL}images/lebanese-food.jpg`} alt="food- on-a-table" 
                    className="img-fluid" style={{maxHeight:'600px'}}/>
                </div>
            </div>
        </div>
    )
}
export default Hero