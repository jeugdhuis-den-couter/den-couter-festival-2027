import React from "react";
import { Link, NavLink } from "react-router-dom";
import tickets from "../../assets/ticketLink.json";

export function menuItems(isMobile, closeSideBar, openSideBar) {
  return (
    <>
      {
        isMobile &&
        <NavLink
          to={"/"}
          title={"Terug naar de startpagina"}
          className={"bm-item header__link"}
          onClick={openSideBar}><span className={"stretch-text"}>Home</span>
        </NavLink>
      }

      <NavLink
        to={"/info"}
        title={"Alles over Den Couter Festival"}
        className={isMobile ? "bm-item header__link" : "header__link"}
        onClick={closeSideBar}><span className={"stretch-text"}>Info</span>
      </NavLink>
      <NavLink
        to={"/sponsors"}
        title={"Alles over onze sponsors"}
        className={isMobile ? "bm-item header__link" : "header__link"}
        onClick={closeSideBar}><span className={"stretch-text"}>Sponsors</span>
      </NavLink>
      <NavLink
        to={"/line-up"}
        title={"Maak kennis met al onze artiesten"}
        className={isMobile ? "bm-item header__link" : "header__link"}
        onClick={closeSideBar}><span className={"stretch-text"}>Line-up</span>
      </NavLink>
      {/*<NavLink*/}
      {/*  to={"/actie"}*/}
      {/*  title={"neem deel aan onze gloednieuwe actie"}*/}
      {/*  className={isMobile ? "bm-item header__link" : "header__link"}*/}
      {/*  onClick={closeSideBar}>Actie*/}
      {/*</NavLink>*/}
      {/* Verborgen tot het programma van 2027 vastligt, zie ook src/App.js */}
      {/*<NavLink*/}
      {/*  to={"/timetable"}*/}
      {/*  title={"Het volledige tijdsschema van al onze artiesten dit jaar"}*/}
      {/*  className={isMobile ? "bm-item header__link" : "header__link"}*/}
      {/*  onClick={closeSideBar}>Timetable*/}
      {/*</NavLink>*/}
      {/*<NavLink*/}
      {/*    to={"/wall-of-fame"}*/}
      {/*    title={"Check welke artiesten onze revue al gepasseerd zijn"}*/}
      {/*    className={isMobile ? "bm-item header__link" : "header__link"}*/}
      {/*    onClick={closeSideBar}>Wall of fame*/}
      {/*</NavLink>*/}
      <Link
        to={tickets.url}
        title={"Koop uw tickets hier"}
        className={isMobile ? "bm-item header__tickets-link" : "header__tickets-link"}
        target={"_blank"}
        rel={"noopener noreferrer"}
        data-stripe-rush><span className={"stretch-text"}>Tickets</span>
      </Link>
    </>
  )
}