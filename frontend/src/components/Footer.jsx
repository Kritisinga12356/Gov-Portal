import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* LEFT : Portal Info */}
        <div className="footer-section">
          <div className="footer-logo">
            <span className="footer-logo-box">G</span>
            <span className="footer-logo-text">Government Info Portal</span>
          </div>

          <p className="footer-desc">
            एक केंद्रीय सूचना पोर्टल जहाँ भारत सरकार की आधिकारिक वेबसाइटें,
            योजनाएँ, नौकरियाँ और छात्रवृत्तियाँ एक ही स्थान पर उपलब्ध हैं।
          </p>

          <p className="footer-desc small">
            This is an information aggregation platform. All links redirect to
            official government portals.
          </p>
        </div>

        {/* CENTER : Important Links */}
        <div className="footer-section">
          <h4>🔗 Important Links</h4>
          <ul className="footer-list">
            <li>🏠 Home</li>
            <li>🌐 Government Websites</li>
            <li>📄 Government Schemes</li>
            <li>💼 Jobs & Recruitment</li>
            <li>🎓 Scholarships</li>
          </ul>
        </div>

        {/* RIGHT : Help & Trust */}
        <div className="footer-section">
          <h4>🛡️ Trust & Help</h4>
          <ul className="footer-list">
            <li>✅ Verified Government Sources</li>
            <li>🔒 Secure & Role-based Access</li>
            <li>📢 Latest Official Updates</li>
            <li>⚠️ No Fake or Private Links</li>
          </ul>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Government Info Portal
        </span>
        <span className="footer-sep">|</span>
        <span>
          Built for public awareness & digital access 🇮🇳
        </span>
      </div>
    </footer>
  );
};

export default Footer;
