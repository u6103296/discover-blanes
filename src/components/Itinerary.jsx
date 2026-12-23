function Itinerary({ selectedActivities, onRemove, onClear }) {
    return (
        <section id="itinerary" className="itinerary">
            <p className="section-label">
                YOUR PERSONAL EXPERIENCE
            </p>

            <h2 className="section-title">
                My trip
            </h2>

            <div className="section-divider"></div>

            <div className="itinerary-container">
                <h3>
                    Selected activities ({selectedActivities.length})
                </h3>

                {selectedActivities.length === 0 ? (
                    <p className="empty-itinerary">
                        Your itinerary is empty.
                        Add your favourite activities!
                    </p>
                ) : (
                    <>
                        <ul className="itinerary-list">
                            {selectedActivities.map(activity => (
                                <li
                                    className="itinerary-item"
                                    key={activity.id}
                                >
                                    <div>
                                        <h4>{activity.name}</h4>
                                        <p>{activity.duration}</p>
                                    </div>

                                    <button
                                        className="remove-button"
                                        onClick={() => onRemove(activity.id)}
                                        aria-label={`Remove ${activity.name}`}
                                    >
                                        Remove
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <button
                            className="clear-button"
                            onClick={onClear}
                        >
                            Clear itinerary
                        </button>
                    </>
                )}
            </div>
        </section>
    );
}

export default Itinerary;