import React from 'react';
import './Header.scss'
import dcfLogo from '../../assets/img/logos/dcf-logo-2026.svg'
import Sidebar from "../Sidebar/Sidebar";
import useMediaQuery from '../../hooks/useMediaQuery'
import { menuItems } from "./HeaderUtils";
import { NavLink } from "react-router-dom";

const Header = () => {
  const mobileDevice = useMediaQuery('(max-width: 750px)');
  return (
    <header id="outer-container" className={"header"}>

      <NavLink
        to={"/"}
        title={"Ga terug naar de startpagina"}
        className={"header__home-link"}>
        <img className={"header__home-link-logo"} src={dcfLogo} alt={"Ga terug naar de startpagina"}/>
      </NavLink>

      {
        mobileDevice ?
          <Sidebar pageWrapId={'page-wrap'} outerContainerId={'outer-container'} />
          :
          <nav className={"header__links header__links--desktop"} role="navigation">
            {
              menuItems(false)
            }
          </nav>
      }
    </header>
  );
};

export default Header;