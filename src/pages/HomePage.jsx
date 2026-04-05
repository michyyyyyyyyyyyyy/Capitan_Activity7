import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="auth-layout">
      <div className="auth-card">
        <h1 className="auth-title">Welcome</h1>
        <p className="auth-subtitle">
          You are now logged in and your account is ready to use.
        </p>

        <div className="home-content">
          <p>
            This is a simple example homepage. In a real application, this is where
            you would show the main content for your users after they log in or
            finish setting up their account.
          </p>
        </div>

        <div className="home-actions">
          <Link to="/login" className="button ghost">
            Log out
          </Link>
          <Link to="/register" className="button ghost">
            Create another account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomePage;

