
import { Link } from 'react-router-dom';
import '../styles/activities.css';

function Home() {
  return (
    <div className="container mt-4 tlemmna-page">

      {/* Welcome section */}
      <section className="home-hero text-center rounded-4 p-5 mb-5">

        <h1 className="display-5 fw-bold mb-3">
          Welcome to ISGS TLEMMNA
        </h1>

        <p className="lead mb-4">
          Connect, share and create unforgettable moments
          with the ISGS community.
        </p>

        <div className="d-flex justify-content-center flex-wrap gap-3">

          <Link to="/list" className="btn btn-primary btn-lg">
            Explore Activities
          </Link>

          <Link to="/add" className="btn btn-outline-primary btn-lg">
            Add Activity
          </Link>

        </div>

      </section>

      {/* Presentation section */}
      <section className="text-center mb-5">

        <h2 className="mb-3">About ISGS TLEMMNA</h2>

        <p className="text-muted">
          ISGS TLEMMNA is a platform designed to bring
          ISGS students together through shared activities,
          meetings and events.
        </p>

      </section>

      {/* Features section */}
      <section className="row g-4 mb-5">

        <div className="col-12 col-md-4">
          <div className="card home-feature feature-discover h-100 shadow-sm">
            <div className="card-body text-center p-4">

              <h3 className="h4">Discover</h3>

              <p>
                Explore activities organized by ISGS students.
              </p>

            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card home-feature feature-connect h-100 shadow-sm">
            <div className="card-body text-center p-4">

              <h3 className="h4">Connect</h3>

              <p>
                Meet other students and build new friendships.
              </p>

            </div>
          </div>
        </div>

        <div className="col-12 col-md-4">
          <div className="card home-feature feature-share h-100 shadow-sm">
            <div className="card-body text-center p-4">

              <h3 className="h4">Share</h3>

              <p>
                Create activities and share memorable moments.
              </p>

            </div>
          </div>
        </div>

      </section>

      {/* Contact section */}
      <section className="text-center mb-5">

        <h2 className="h4">Have a question?</h2>

        <p className="text-muted">
          Feel free to contact us for more information.
        </p>

        <Link to="/contact" className="btn btn-outline-primary">
          Contact Us
        </Link>

      </section>

    </div>
  );
}

export default Home;
