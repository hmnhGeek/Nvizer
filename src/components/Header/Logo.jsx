import React from "react";
import darkLogo from "../../images/logo-mark.svg";
import lightLogo from "../../images/logo-mark-light.svg";

// one mark per theme; CSS shows the matching one
const Logo = () => (
  <>
    <img src={lightLogo} alt="Nvizer logo" className="h-11 w-11 dark:hidden" />
    <img src={darkLogo} alt="Nvizer logo" className="hidden h-11 w-11 rounded-[11px] ring-1 ring-primary/30 dark:block" />
  </>
);

export default Logo;
