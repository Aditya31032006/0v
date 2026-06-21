"use client";

import Link from "next/link";
import "../../styles/footer.scss";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="marketplace-page-footer">
      <div className="footer-top-row">
        <span className="footer-brand">EQUITY</span>
        <div className="footer-links">
          <Link href="#">Terms</Link>
          <Link href="#">Intelligence</Link>
          <Link href="#">Provenance</Link>
          <Link href="#">Support</Link>
        </div>
      </div>
      <div className="footer-copyright">
        © {currentYear} EQUITY P2P. BUILT FOR STRUCTURAL INTEGRITY.
      </div>
    </footer>
  );
}
