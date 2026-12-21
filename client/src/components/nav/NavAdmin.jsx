import NavLink from "./NavLink";
import { MyAccount } from "../index";
import { useHeaderNav } from "../header/hooks/useHeaderNav";

const NAV_LINKS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/users", label: "Users" },
  { to: "/cars", label: "Cars" },
  { to: "/services", label: "Services" },
  { to: "/messages", label: "Messages" },
  { to: "/messages-contact", label: "Customer Messages" },
  { to: "/appointments", label: "Appointments" },
];

const NavAdmin = () => {
  const { closeNav } = useHeaderNav();

  return (
    <>
      {NAV_LINKS.map((link) => (
        <NavLink key={link.to} to={link.to} onClick={closeNav}>
          {link.label}
        </NavLink>
      ))}
      <MyAccount />
    </>
  );
};

export default NavAdmin;
