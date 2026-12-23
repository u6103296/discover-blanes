import activities from '../data/activities.json';
import ActivityCard from './ActivityCard';

function ActivityList({ selectedActivities, onAdd }) {
    return (
        <section id="activities" className="activities">
            <p className="section-label">
                CREATE YOUR OWN EXPERIENCE
            </p>

            <h2 className="section-title">
                Plan your visit
            </h2>

            <div className="section-divider"></div>

            <p className="introduction-text">
                Choose your favourite activities and create
                your personal itinerary.
            </p>

            <div className="activities-grid">
                {activities.map(activity => (
                    <ActivityCard
                        key={activity.id}
                        activity={activity}
                        onAdd={onAdd}
                        isSelected={selectedActivities.some(
                            item => item.id === activity.id
                        )}
                    />
                ))}
            </div>
        </section>
    );
}

export default ActivityList;