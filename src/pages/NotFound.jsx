import { Link } from "@tanstack/react-router";

function NotFound() {
  return (
    <main className="notfound-page">
      <p className="notfound-code">404</p>
      <h1 className="notfound-heading">Page not found</h1>
      <p className="notfound-text">
        The page you are looking for doesn't exist or has been moved.
      </p>

      <div className="notfound-links">
        <Link to="/" className="notfound-home">Go to Home</Link>
        <Link to="/courses" className="notfound-courses">Explore Courses</Link>
      </div>
    </main>
  );
}

export default NotFound;
