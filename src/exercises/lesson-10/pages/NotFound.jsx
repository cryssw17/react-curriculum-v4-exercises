import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <section>
      <h2>404: Not Found</h2>
      <p>Invalid path: {pathname}</p>
      <Link to="/lessons/lesson-10/">Back Home</Link>
    </section>
  );
}
