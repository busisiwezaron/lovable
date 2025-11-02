import React from "react";

const Footer = () => (
  <footer
    className="text-center py-3 mt-5"
    style={{
      background: "linear-gradient(135deg, #ffe3f0, #ffeff8)",
      color: "#4b2e83",
      fontWeight: "500",
      borderTop: "2px solid #ff6f91",
    }}
  >
    <small>
      💖 Lovable © {new Date().getFullYear()} — Made with ❤️ for movie lovers
    </small>
  </footer>
);

export default Footer;
