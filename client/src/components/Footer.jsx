export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <div className="footer-coin">€</div>
        <div className="footer-text">
          <span className="footer-title">Money</span>
          <span className="footer-accent">Tracker</span>
        </div>
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} All rights reserved
      </p>
    </footer>
  );
}
