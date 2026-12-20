import NavLink from "./NavLink";
import { MyAccount } from "../index";
import { useHeaderNav } from "../header/hooks/useHeaderNav";

const NAV_LINKS = [
  { to: "/myCars", label: "MyCars" },
  { to: "/messages", label: "Messages" },
  { to: "/appointments", label: "Appointments" },
];

const NavUser = () => {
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

export default NavUser;
