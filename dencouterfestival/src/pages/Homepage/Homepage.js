import React from 'react';
import logo from '../../assets/img/logos/dcf-logo-2026.svg';
import "./Homepage.scss";
import "../Pages.scss";
import { useSetPageTitle } from "../usePageUtils";
import {NavLink} from "react-router-dom";
import tickets from "../../assets/ticketLink.json";
import PageArtwork from "../../components/PageArtwork/PageArtwork";

const Homepage = (props) => {

  useSetPageTitle(props.title);

  return (
    <>
      <PageArtwork vivid/>
      <div className={"page__content homepage__content"}>
        <div className={"homepage-logo-date-wrapper"}>
          {/*<Link*/}
          {/*  to={"https://www.facebook.com/dencouterfestival"}*/}
          {/*  title={"Facebook pagina: Den Couter Festival"}*/}
          {/*  className={"header__tickets-link"}*/}
          {/*  target={"_blank"}*/}
          {/*  rel={"noopener noreferrer"}>STAY TUNED*/}
          {/*</Link>*/}
          <span className={"homepage__text homepage__text--bold"}>9 en 10 april 2027</span>
          <div className={"homepage__intro"}>
            <p>Den Couter Festival is hét evenement voor en door de jeugd!</p>
            <p>Twee dagen lang feest, met veel muziek, sfeer en fun. Honger? Onze foodtrucks houden je energie op peil.</p>
            <p>Mis het niet!</p>
          </div>
          {/*<span className={"homepage__text homepage__text--more-info" }>More info soon!</span>*/}
          <div className={"homepage-button-wrapper"}>
            <a
                title={"Koop uw tickets"}
                className={"homepage__button homepage__button--regular"}
                href={tickets.url}
                target={"_blank"}
                rel={"noopener noreferrer"}
                data-stripe-rush
                ><span className={"stretch-text"}>Koop je ticket</span>
            </a>
            <NavLink
                to={"/line-up"}
                title={"Check de line-up"}
                className={"homepage__button homepage__button--inverted"}
                ><span className={"stretch-text"}>Check de line-up</span>
            </NavLink>
          </div>
        </div>
        <img className={"homepage-logo"} src={logo} alt={"logo Den Couter Festival"} width={800} height={200}/>
      </div>
    </>
  );
};

export default Homepage;