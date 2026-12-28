import React, { useState } from 'react';
import {titleCurlyUnderlineDecoration, useSetPageScrolling, useSetPageTitle} from "./usePageUtils";
import LineUpDetail from "./LineUp/LineUpDetail/LineUpDetail";
import LineUpCard from "./LineUp/LineUpCard/LineUpCard";
import "./LineUp/LineUp.scss"
import PageArtwork from "../components/PageArtwork/PageArtwork";

const WallOfFame = (props) => {
  const [showDetail, setShowDetail] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState({});
  const selectedArtistHandler = (selectedArtist) => {
    setShowDetail(true);
    setSelectedArtist(selectedArtist);
  }
  useSetPageTitle(props.title);
  useSetPageScrolling(showDetail);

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
      <div className={"page__content wall-of-fame-page__content"}>
        <div className={"page__title-wrapper"}>
          <h1 className={"page__title"}>Wall of fame</h1>
          {titleCurlyUnderlineDecoration()}
        </div>

        <div className={"line-up__section line-up__section--previous-years"}>
          <div className={"line-up__cards-group"}>
            {
              props.artists?.artistsPreviousYears.map((artist, index) => {
                return (
                    <LineUpCard
                        key={"previous-" +  index}
                        artist={artist}
                        onClick={() => selectedArtistHandler(artist) }
                    />
                )
              })
            }
          </div>
        </div>
      </div>
      </>
  );
};

export default WallOfFame;