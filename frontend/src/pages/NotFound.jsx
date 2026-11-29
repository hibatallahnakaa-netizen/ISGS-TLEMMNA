
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="not-found">
      <span className="eyebrow">WRONG TURN!</span>
      <h1>404</h1>
      <h2>THIS PAGE IS OFF THE GRID.</h2>
      <p>Looks like this page doesn't exist.</p>

      <br />

      <Link to="/home" className="btn btn-purple">
        BACK TO HOME ↗
      </Link>
    </div>
  );
}

export default NotFound;
