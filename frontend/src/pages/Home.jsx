const Home = ({ goToLogin }) => {
  return (
    <div className="auth-page home-bg">
      <div className="card home-card">
        <span className="home-badge">Academic Portal</span>

        <h1 className="home-title">
          Student <span>Management</span> System
        </h1>

        <p className="home-subtitle">
          A centralized platform to manage students, teachers,
          attendance and academic records with ease.
        </p>

        <button className="btn home-btn" onClick={goToLogin}>
          Get Started →
        </button>

        <p className="home-footer">
          Secure • Simple • Scalable
        </p>
      </div>
    </div>
  );
};

export default Home;