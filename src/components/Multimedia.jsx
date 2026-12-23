import blanesVideo from '../assets/videos/blanes.mp4';
import seaAudio from '../assets/audio/sea.mp3';

function Multimedia() {
    return (
        <section id="multimedia" className="multimedia">
            <p className="section-label">
                A MULTISENSORY EXPERIENCE
            </p>

            <h2 className="section-title">
                Feel Blanes
            </h2>

            <div className="section-divider"></div>

            <p className="introduction-text">
                Experience the sights and sounds of the Mediterranean.
            </p>

            <div className="multimedia-grid">

                <article className="media-card">
                    <video className="media-video" controls aria-label="Blanes in motion">
                        <source src={blanesVideo} type="video/mp4" />
                        Your browser does not support video playback.
                    </video>

                    <div className="media-content">
                        <h3>Blanes in motion</h3>

                        <p>
                            Discover the beauty of our town through
                            a short promotional video.
                        </p>
                    </div>
                </article>

                <article className="media-card">
                    <div className="audio-container">
                        <span aria-hidden="true">🌊</span>

                        <audio controls aria-label="Sounds of the Mediterranean">
                            <source src={seaAudio} type="audio/mpeg" />
                            Your browser does not support audio playback.
                        </audio>
                    </div>

                    <div className="media-content">
                        <h3>Sounds of the Mediterranean</h3>

                        <p>
                            Relax and listen to the sound of the waves
                            on the coast of Blanes.
                        </p>
                    </div>
                </article>

            </div>
        </section>
    );
}

export default Multimedia;