import React from 'react';
import "./Sponsors.scss";
import "./SponsorCard.scss"
import "../Pages.scss";
import PropTypes from "prop-types";
import {
  titleCurlyUnderlineDecoration,
  useSetPageTitle
} from "../usePageUtils";
import {renderSponsorCardList} from "./SponsorUtils";
import PageArtwork from "../../components/PageArtwork/PageArtwork";

const Sponsors = (props) => {
  useSetPageTitle(props.title);

  return (
    <>
      <PageArtwork/>
      <div className={"page__content sponsor-page__content"}>
        <div className={"page__title-wrapper"}>
          <h1 className={"page__title"}>Sponsors</h1>
          {titleCurlyUnderlineDecoration()}
        </div>
        <h2 className={"sponsor-page__text"}><span>Met veel dank aan onze sponsors!</span> <span>Dankzij hun steun kunnen we ons programma uitbreiden, er opnieuw een topeditie van maken en het uitgaansleven in de Westhoek doen bruisen.</span></h2>
        {renderSponsorCardList(props.sponsors, 1000)}
        {renderSponsorCardList(props.sponsors, 500)}
        {renderSponsorCardList(props.sponsors, 250)}
        {renderSponsorCardList(props.sponsors, 100)}
      </div>
    </>
  );
};

export default Sponsors;

Sponsors.propTypes = {
  title: PropTypes.string.isRequired
}