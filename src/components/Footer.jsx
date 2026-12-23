function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-column">
                    <a href="#home" className="logo">
                        BLANES
                        <span>COSTA BRAVA</span>
                    </a>

                    <p>
                        Discover the gateway to the Costa Brava
                        and create your own Mediterranean experience.
                    </p>
                </div>

                <div className="footer-column">
                    <h3>Explore</h3>

                    <nav
                        className="footer-navigation"
                        aria-label="Footer navigation"
                    >
                        <a href="#home">Home</a>
                        <a href="#multimedia">Multimedia</a>
                        <a href="#activities">Activities</a>
                        <a href="#itinerary">My trip</a>
                    </nav>
                </div>

                <div className="footer-column">
                    <h3>About this project</h3>

                    <p>Multimedia and User Interfaces</p>
                    <p>University of Girona</p>
                    <p>Academic year 2026–2027</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 Discover Blanes ·
                    Developed by Arnau López i Vega
                </p>
            </div>
        </footer>
    );
}

export default Footer;