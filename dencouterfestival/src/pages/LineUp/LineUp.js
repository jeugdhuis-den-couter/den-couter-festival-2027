import React, { useState } from 'react';
import "./LineUp.scss";
import "../Pages.scss";
import PropTypes from "prop-types";
import {
  titleCurlyUnderlineDecoration,
  useSetPageScrolling,
  useSetPageTitle
} from "../usePageUtils";
import LineUpCard from "./LineUpCard/LineUpCard";
import LineUpDetail from "./LineUpDetail/LineUpDetail";
import {NavLink} from "react-router-dom";
import PageArtwork from "../../components/PageArtwork/PageArtwork";

const LineUp = (props) => {
  const [showDetail, setShowDetail] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState({});
  const selectedArtistHandler = (selectedArtist) => {
    setShowDetail(true);
    setSelectedArtist(selectedArtist);
  }
  useSetPageTitle(props.title);
  useSetPageScrolling(showDetail);

  const thisYear = new Date().getFullYear();

  return (
    <>
      {
        showDetail &&
        <LineUpDetail
          show={showDetail}
          onHide={() => setShowDetail(false)}
          selectedArtist={selectedArtist}
        />
      }
      <PageArtwork/>
      <div className={"page__content line-up-page__content"}>
        {
          props.artists && props.artists.spotlights.length >0 &&
            <>
              <div className={"page__title-wrapper"}>
                <h1 className={"page__title"}>Spotlights</h1>
                {titleCurlyUnderlineDecoration()}
              </div>
              <div className={"line-up__section line-up__section--spotlights"}>
                <div className={"line-up__cards-group"}>
                  {
                    props.artists.spotlights.map((artist, index) => {
                      return (
                          <LineUpCard
                              key={"spotlight-" + index}
                              artist={artist}
                              additionalClassName={"spotlight"}
                              onClick={() => selectedArtistHandler(artist)}
                          />
                      )
                    })
                  }
                </div>
              </div>
            </>
        }

        {
          props.artists.artistsThisYear.length >0 &&
            <h1 className={"page__title"}>Line-up {thisYear}</h1>
        }

        {
          props.artists.artistsThisYear.length >0 ?
            <div className={"line-up__section line-up__section--this-year"}>
              <div className={"line-up__cards-group"}>
                {
                  props.artists.artistsThisYear.map((artist, index) => {
                    return (
                      <LineUpCard
                        key={"this-year-" + index}
                        artist={artist}
                        onClick={() => selectedArtistHandler(artist) }
                        showYear={false}
                      />
                    )
                  })
                }
              </div>
            </div> : <h2>STAY TUNED</h2>
        }

        <NavLink
            to={"/wall-of-fame"}
            title={"Check de line-up"}
            className={"line-up__button"}
        ><span className={"stretch-text"}>Check de wall of fame</span>
        </NavLink>
      </div>
    </>
  );
};


export default LineUp;

LineUp.propTypes = {
  title: PropTypes.string.isRequired
}