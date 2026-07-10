import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBasket, faTags } from "@fortawesome/free-solid-svg-icons";
import { Link ,NavLink} from "react-router-dom";
export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="link">
          <FontAwesomeIcon icon={faTags} className="fa-icon" />
          <span className="brand-title">Eazy Stickers</span>
        </Link>
        <nav className="nav">
          <ul>
            <li>
              <NavLink to="/home" className={({ isActive }) => (isActive ? "underline nav-link" : "nav-link")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link underline" : "nav-link")}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link underline" : "nav-link")}>
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/login" className={({ isActive }) => (isActive ? "nav-link underline" : "nav-link")}>
                Login
              </NavLink>
            </li>
            <li>
              <Link to="/cart" className="nav-link">
                <FontAwesomeIcon icon={faShoppingBasket} />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

// export default Header;