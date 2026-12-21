import "./myAccount.css";
import { Link } from "react-router-dom";
import { useAccountMenu } from "./hooks/useAccountMenu";

const MyAccount = () => {
  const { username, open, toggle, handleBlur, handleNavigate, handleLogoutClick } =
    useAccountMenu();

  return (
    <div className={`dropdown${open ? " is-open" : ""}`} onBlur={handleBlur}>
      <button aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
        {username || "My Account"}
      </button>
      <div className="dropdown-content">
        <Link to="/myCars" onClick={handleNavigate}>
          {username}
        </Link>
        <button onClick={handleLogoutClick}>LogOut</button>
      </div>
    </div>
  );
};

export default MyAccount;
