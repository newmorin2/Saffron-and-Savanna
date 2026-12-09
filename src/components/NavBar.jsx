function NavBar(){
    return(
        <nav className="navbar navbar-expand-md border-bottom sticky-top little-navbar">
            <div className="container px-4">
                <a href="#" className="navbar-brand">Saffron & Savanna</a>

                {/* Hamburger Icon */}
                <button 
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                <span className="navbar-toggler-icon"></span>
                </button>

                <div className="navbar-collapse collapse" id="navbarMenu">
                    <div className="navbar-nav mx-auto">
                        <a href="#home" className="nav-link">Home</a>
                        <a href="#menu" className="nav-link">Menu</a>
                        <a href="#story" className="nav-link">Our Story</a>
                        <a href="#contact" className="nav-link">Contact</a>
                        <a href="#visit" className="nav-link">Visit Us</a>
                    </div>
                </div>

                <a href="#menu" className="btn text-white menu-btn d-none d-md-block">See the menu</a>
            </div>
        </nav>
    )
}
export default NavBar