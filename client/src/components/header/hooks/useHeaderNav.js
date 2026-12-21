import useLogout from "../../../hooks/useLogout";
import { useHeaderUIStore } from "../../../stores/uiStores";

/**
 * Mobile-nav and login-modal actions used by the header and the nav menus.
 * Links close the mobile menu; only the hamburger button toggles it.
 */
export const useHeaderNav = () => {
  const isNavOpen = useHeaderUIStore((s) => s.isNavOpen);
  const toggleNav = useHeaderUIStore((s) => s.toggleNav);
  const closeNav = useHeaderUIStore((s) => s.closeNav);
  const toggleLogin = useHeaderUIStore((s) => s.toggleLogin);
  const { onLogout } = useLogout();

  const openLogin = () => {
    closeNav();
    toggleLogin();
  };

  const handleLogout = () => {
    closeNav();
    onLogout();
  };

  return { isNavOpen, toggleNav, closeNav, openLogin, handleLogout };
};
