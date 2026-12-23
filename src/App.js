import { useState } from 'react';
import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Multimedia from './components/Multimedia';
import ActivityList from './components/ActivityList';
import Itinerary from './components/Itinerary';
import Footer from './components/Footer';

function App() {
    const [selectedActivities, setSelectedActivities] = useState([]);

    function addActivity(activity) {
        setSelectedActivities(previous => {
            if (previous.some(item => item.id === activity.id)) {
                return previous;
            }

            return [...previous, activity];
        });
    }

    function removeActivity(id) {
        setSelectedActivities(previous =>
            previous.filter(activity => activity.id !== id)
        );
    }

    function clearItinerary() {
        setSelectedActivities([]);
    }

    return (
        <div className="App">
            <Header activityCount={selectedActivities.length} />

            <main>
                <Hero />
                <Introduction />
                <Multimedia />

                <ActivityList
                    selectedActivities={selectedActivities}
                    onAdd={addActivity}
                />

                <Itinerary
                    selectedActivities={selectedActivities}
                    onRemove={removeActivity}
                    onClear={clearItinerary}
                />
            </main>

            <Footer />
        </div>
    );
}

export default App;