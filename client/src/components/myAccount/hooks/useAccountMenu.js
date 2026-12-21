import { useState } from "react";
import { useUserStore } from "../../../stores/userStore";
import { useHeaderNav } from "../../header/hooks/useHeaderNav";

/** Open/close state and actions for the "My Account" dropdown in the nav bar. */
export function useAccountMenu() {
  const username = useUserStore((s) => s.user?.username);
  const { closeNav, handleLogout } = useHeaderNav();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return {
    username,
    open,
    toggle: () => setOpen((o) => !o),
    // Close when focus leaves the dropdown (but not when it moves inside it)
    handleBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) close();
    },
    handleNavigate: () => {
      closeNav();
      close();
    },
    handleLogoutClick: () => {
      handleLogout();
      close();
    },
  };
}
