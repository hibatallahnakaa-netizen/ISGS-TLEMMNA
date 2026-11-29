
import { Link } from 'react-router-dom';
import '../styles/activities.css';

function Contact() {
  return (
    <div className="container mt-4 mb-5 tlemmna-page">

      <div className="text-center mb-4">

        <h1 className="fw-bold">Contact Us</h1>

        <p className="text-muted">
          We would love to hear from you!
        </p>

      </div>

      <div className="row justify-content-center">

        <div className="col-12 col-md-8 col-lg-6">

          <div className="card contact-card shadow-sm">

            <div className="card-body p-4">

              <div className="mb-4">

                <h5>Institution</h5>

                <p className="text-muted">
                  Institut Supérieur de Gestion de Sousse
                </p>

              </div>

              <hr />

              <div className="mb-4">

                <h5>Location</h5>

                <p className="text-muted">
                  Sousse, Tunisia
                </p>

              </div>

              <hr />

              <div className="mb-4">

                <h5>Project Team</h5>

                <p className="text-muted">
                  ISGS TLEMMNA Development Team
                </p>

              </div>

              <hr />

              <div className="mb-3">

                <h5>About this project</h5>

                <p className="text-muted">
                  This platform was developed as part of
                  our Advanced Web Development project
                  to connect ISGS students.
                </p>

              </div>

              <Link
                to="/home"
                className="btn btn-primary w-100"
              >
                Back to Home
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Contact;
