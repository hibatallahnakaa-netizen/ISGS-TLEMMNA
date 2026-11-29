
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://localhost:5000/api/activities';

function Home() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load activities');
        return response.json();
      })
      .then((data) => setActivities(data.slice(0, 3)))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container home-page">

      {/* HERO */}
      <section className="editorial-hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR PEOPLE. YOUR PLACE.</span>

          <h1>
            HEY,
            <br />
            <span>ISGS!</span>
            <br />
            WE'RE ALL HERE.
          </h1>

          <p className="hero-description">
            A space to meet, share ideas, discover activities and
            create unforgettable moments with the ISGS community.
          </p>

          <Link to="/list" className="btn btn-purple">
            EXPLORE ACTIVITIES ↗
          </Link>
        </div>

        <div className="hero-art">
          <img
            src="/images/campus.jpg"
            alt="University campus building"
          />

          <span className="collage-sticker sticker-made">
            MADE FOR
            <br />
            ISGS ✳
          </span>

          <span className="collage-sticker sticker-flower">✿</span>
          <span className="collage-sticker sticker-star">✳</span>

          <div className="collage-caption">
            THE PLACE WHERE WE CONNECT.
          </div>
        </div>

        <span className="hero-decoration hero-decoration-one">✳</span>
        <span className="hero-decoration hero-decoration-two">★</span>
      </section>

      {/* ABOUT */}
      <section className="editorial-about">
        <div className="about-photo">
          <img
            src="/images/community.jpg"
            alt="Friends spending time together"
          />
          <span className="photo-sticker">GOOD PEOPLE<br />GOOD MOMENTS</span>
        </div>

        <div className="about-copy">
          <span className="eyebrow">WHAT IS TLEMMNA?</span>

          <h2 className="section-title">
            MORE THAN A UNIVERSITY.
            <br />
            IT'S A COMMUNITY.
          </h2>

          <p className="section-description">
            ISGS TLEMMNA brings current and former ISGS students
            together in one place. Discover what's happening,
            connect with the community and be part of the moments
            that make student life special.
          </p>

          <div className="about-signature">
            <span>MADE WITH THE ISGS COMMUNITY</span>
            <span>✳</span>
          </div>
        </div>
      </section>

      {/* LATEST ACTIVITIES */}
      <section className="section-block home-activities">
        <div className="activities-heading">
          <div>
            <span className="eyebrow">WHAT'S HAPPENING?</span>
            <h2 className="section-title">
              THE LATEST ACTIVITIES <span>✳</span>
            </h2>
          </div>

          <Link to="/list" className="btn btn-light">
            VIEW ALL ACTIVITIES ↗
          </Link>
        </div>

        {loading ? (
          <div className="loading-state">
            LOADING THE GOOD STUFF...
          </div>
        ) : activities.length === 0 ? (
          <div className="empty-state">
            <span className="empty-decoration">✿</span>
            <h3>NOTHING HERE YET!</h3>
            <p>New activities will appear here when available.</p>
            <Link to="/list" className="btn btn-purple">
              EXPLORE ACTIVITIES ↗
            </Link>
          </div>
        ) : (
          <div className="activity-grid">
            {activities.map((activity, index) => (
              <article
                className={`activity-card editorial-card card-${index + 1}`}
                key={activity.id}
              >
                <div className="card-topline">
                  <span>ISGS / ACTIVITY {String(index + 1).padStart(2, '0')}</span>
                  <span>✳</span>
                </div>

                <div className="activity-card-art">
                  {['✳', '✿', '★'][index]}
                </div>

                <h3>{activity.title}</h3>

                <p>
                  {activity.description || 'Discover this activity.'}
                </p>

                <div className="activity-meta">
                  {activity.activity_date
                    ? new Date(activity.activity_date).toLocaleDateString()
                    : 'DATE TO BE ANNOUNCED'}
                </div>

                <Link
                  className="btn btn-purple"
                  to={`/activities/${activity.id}`}
                >
                  SEE DETAILS ↗
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="editorial-cta">
        <div className="cta-content">
          <span className="eyebrow">THIS IS YOUR COMMUNITY</span>

          <h2>
            SHOW UP.
            <br />
            MEET PEOPLE.
            <br />
            <span>MAKE MEMORIES.</span>
          </h2>

          <Link to="/list" className="btn btn-yellow">
            LET'S GO ↗
          </Link>
        </div>

        <div className="cta-art">
          <span className="cta-star">✳</span>
          <span className="cta-flower">✿</span>
          <div className="cta-orbit">ISGS<br />TLEMMNA</div>
          <span className="cta-smiley">☺</span>
        </div>
      </section>

    </div>
  );
}

export default Home;
