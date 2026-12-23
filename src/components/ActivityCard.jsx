function ActivityCard({ activity, onAdd, isSelected }) {
    return (
        <article className="activity-card">
            <img
                className="activity-image"
                src={require(`../assets/images/${activity.image}`)}
                alt={activity.name}
            />

            <div className="activity-content">
                <span className="activity-category">
                    {activity.category}
                </span>

                <h3>{activity.name}</h3>

                <p>{activity.description}</p>

                <p className="activity-duration">
                    Estimated duration: {activity.duration}
                </p>

                <button
                    className="activity-button"
                    onClick={() => onAdd(activity)}
                    disabled={isSelected}
                >
                    {isSelected ? "Added to my trip" : "+ Add to my trip"}
                </button>
            </div>
        </article>
    );
}

export default ActivityCard;