import { useState } from "react";
import "./Navbar.css";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Overview", href: "#overview" },
  { label: "JSON Formatter", href: "#json-formatter" },
  { label: "Base64", href: "#base64-tool" },
  { label: "Text Analyzer", href: "#text-analyzer" },
  { label: "Regex Tester", href: "#regex-tester" },
  { label: "Snippets", href: "#snippets" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-inner">
        <a href="#overview" className="navbar-brand" onClick={handleLinkClick}>
          <span className="navbar-logo" aria-hidden="true">
            &lt;/&gt;
          </span>
          <span className="navbar-title">DevKit</span>
          <span className="navbar-badge">Pro</span>
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={`hamburger ${menuOpen ? "open" : ""}`} />
        </button>

        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="navbar-link"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
