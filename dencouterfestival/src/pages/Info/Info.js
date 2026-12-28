import React from 'react';
import "./Info.scss";
import "../Pages.scss";
import PropTypes from "prop-types";
import {titleCurlyUnderlineDecoration, useSetPageTitle} from "../usePageUtils";
import PageArtwork from "../../components/PageArtwork/PageArtwork";
import {NavLink} from "react-router-dom";

const Info = (props) => {

  useSetPageTitle(props.title);

  return (
    <>
      <PageArtwork/>
      <div className={"page__content info-page__content"}>
        <div className={"page__title-wrapper"}>
          <h1 className={"page__title"}>Info</h1>
          {titleCurlyUnderlineDecoration()}
        </div>
        <div className={"info-page__box-wrapper"}>
          <p className={"info-page__paragraph"}>Op 9 en 10 april 2027 verwelkomen we jullie graag terug op de ondertussen vijftiende editie van Den Couter Festival! Het festival belooft opnieuw een fantastische ervaring te worden, waarbij je de kans krijgt om kennis te maken met diverse muziekstijlen. Naar onze vertrouwde formule, vullen we opnieuw drie podia met een mix van lokaal talent én grotere namen uit de muziekwereld. Op deze manier willen we een sfeervolle en unieke beleving creëren voor al onze bezoekers.</p>
          <p className={"info-page__paragraph"}>Den Couter Festival wordt georganiseerd door Jeugdhuis Den Couter vzw. We zijn er dus door de jeugd, maar niet enkel voor de jeugd! Onze line-up is zo samengesteld dat een breed publiek er zijn ding in kan vinden. Of je nu komt dansen in de Boombox, meezingen aan de Mainstage, of Club 26 komt ontdekken: we zijn er van overtuigd dat je hier een good time zult hebben.</p>
          <p className={"info-page__paragraph"}>Een festival draait natuurlijk niet alleen om muziek. Daarom hebben we ook een gezellige tuin waar je lekker kan rondlopen, even uitblazen én genieten van de gezellige sfeer. In deze tuin vind je verschillende foodtrucks met lekkernijen uit diverse culturen. Verdorsten zal je hier ook zeker niet: onze bars zijn voorzien van een ruime selectie drankjes, zowel alcoholisch als niet-alcoholisch. Van een ijskoud biertje tot een zomers drankje, er is voor ieder wat wils!</p>
          <p className={"info-page__paragraph"}>Ons doel is mensen samenbrengen met muziek, zonder daarbij uit te zijn op de inhoud van hun portefeuille. Daarom is een deel van onze missie: goeie namen strikken en deze aanbieden tegen een lage prijs.  Op deze manier willen we een gezellige en ontspannen sfeer creëren waarin iedereen zich thuis voelt.</p>
          <p className={"info-page__paragraph"}>Kort gezegd: Of je nu houdt van rock, pop, dance of hip-hop, er is voor elk wat wils op Den Couter Festival. Mis deze unieke kans niet om nieuwe artiesten te ontdekken en te genieten van bekendere namen in een intieme sfeer.</p>
          <p className={"info-page__paragraph"}>Bestel nu je tickets en we zien je graag op 9 en 10 april 2027!</p>
        </div>
        <NavLink
            to={"/wall-of-fame"}
            title={"Check de line-up"}
            className={"line-up__button"}
        >Check de wall of fame
        </NavLink>
      </div>
    </>
  );
};

export default Info;

Info.propTypes = {
  title: PropTypes.string.isRequired
}