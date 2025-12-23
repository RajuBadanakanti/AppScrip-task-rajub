import { Search, Heart, ShoppingBag, UserRound } from "lucide-react";
import "./index.css";

const NAVIGATION_TABS = [
  { id: 1, label: "SHOP", tab: "#shop" },
  { id: 2, label: "SKILLS", tab: "#skills" },
  { id: 3, label: "STORIES", tab: "#stories" },
  { id: 4, label: "ABOUT", tab: "#about" },
  { id: 5, label: "CONTACT US", tab: "#contact" },
];

const Header = () => {
  return (
    <div className="header-main-container">
    <header className="header-content-container">
      {/* Logos and Navigation Links */}
      <div className="logo-navs-container">
        <a href="#home" rel="noopener noreferrer" className="logo-image">
          <img src="/images/Logo.png" alt="logo" />
        </a>
        <h1 className="logo-heading">LOGO</h1>
        <nav className="header-navigations">
          <a className="nav-icons"><Search /></a>
          <a className="nav-icons"><Heart /></a>
          <a className="nav-icons"><ShoppingBag /></a>
          <a className="nav-icons"><UserRound /></a>
          <select className="lug-select">
            <option className="lug-options">ENG</option>
            <option className="lug-options">TEL</option>
          </select>
        </nav>
      </div>

      {/* Navigation Tabs */}
      <nav className="navigation-tabs-container">
        {NAVIGATION_TABS.map((each) => (
          <a
            key={each.id}
            href={each.tab}
            rel="noopener noreferrer"
            className="navigation-tabs"
          >
            {each.label}
          </a>
        ))}
      </nav>
    </header>
    {/* <hr className="h-line"/> */}
    </div>
  );
};

export default Header;
