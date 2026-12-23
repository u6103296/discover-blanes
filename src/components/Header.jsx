function Header({ activityCount }) {
    return (
        <header className="header">
            <a href="#home" className="logo">
                BLANES
                <span>COSTA BRAVA</span>
            </a>

            <nav className="navigation" aria-label="Main navigation">
                <a href="#home">Home</a>
                <a href="#multimedia">Multimedia</a>
                <a href="#activities">Activities</a>
                <a href="#itinerary" className="trip-button">
                    My trip ({activityCount})
                </a>
            </nav>
        </header>
    );
}

export default Header;