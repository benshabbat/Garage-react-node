import { Link } from "react-router-dom";
import { useHeaderNav } from "../header/hooks/useHeaderNav";

const SECTION_LINKS = [
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
  { href: "#reviews", label: "Reviews" },
];

const NavLanding = () => {
  const { closeNav, openLogin } = useHeaderNav();

  return (
    <>
      {SECTION_LINKS.map(({ href, label }) => (
        <a key={href} href={href} onClick={closeNav}>
          {label}
        </a>
      ))}
      <Link to="/signup" onClick={closeNav} className="nav-signup-link">
        Sign Up
      </Link>
      <button onClick={openLogin}>Login</button>
    </>
  );
};

export default NavLanding;
