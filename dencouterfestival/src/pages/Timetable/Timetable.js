import React, {useEffect, useState } from 'react';
import './Timetable.scss';
import './Timetable-external.scss';
import "../Pages.scss";
import PropTypes from 'prop-types';
import { titleCurlyUnderlineDecoration, useSetPageTitle, useSetPageScrolling } from "../usePageUtils";
import TimetableColumn from "./TimetableColumn/TimetableColumn";
import data from './timetabledata.json'
import { generateTimestampList, orderCards } from "./TimeTableUtils";
import {
  objectToCompareNlDateStringAgainstNow,
  hasEventStarted,
  hasDatePassed,
  hasEventEnded
} from "./TimetableLiveUtilsMillis";
import {
  fetchDataPromiseFromApi,
  promiseHandling,
  addMatchingAssetURLToObject
} from "../../API/ContentfulHelpers";
import LineUpDetail from "../LineUp/LineUpDetail/LineUpDetail";
// TODO: uncomment if you want to manually change the timestamp
// import {helperButtons} from "./timetableDevelopmentUtils";
// import {timestamps} from "./timetableDevelopmentUtils";
// import useCallback from 'react';

const Timetable = (props) => {
  const [eventDataAndStagesArray, setEventDataAndStagesArray] = useState([]);
  const [showDetail, setShowDetail] = useState(false);
  const [selectedArtist, setSelectedArtist] = useState({});

  // TODO: make pulse stand on top (position absolute timeline card)
  // TODO: maybe disable vertical auto-scrolling on mobile?
  // TODO: automatic horizontal scrolling on mobile?
  const [currentTimeString] = useState();
  const eventStarted = hasEventStarted(objectToCompareNlDateStringAgainstNow(data[0].date));
  const eventEnded = hasEventEnded(objectToCompareNlDateStringAgainstNow((data[data.length - 1]).date));

  // TODO: uncomment if you want to manually change the timestamp
  // const now = new Date();
  // const updateTime = useCallback((newTime) => {setCurrentTime(newTime)}, [setCurrentTime]);
  // const updateTimeString = useCallback((newTimeString) => {setCurrentTimeString(newTimeString)}, [setCurrentTimeString]);


  // Check every second and set the new time
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const newTime = new Date();
  //     setCurrentTime(`${newTime.getHours()}:${newTime.getMinutes()}`);
  //     setCurrentTimeString(newTime.getFullYear() + "/" + (newTime.getMonth() + 1) + "/" + newTime.getDate() + " " + newTime.getHours()+ ":" + newTime.getMinutes())
  //   }, 1000);
  //   return () => clearInterval(interval);
  // }, []);

  useEffect(() => {
    orderCards();
      // A hack to modify timestamps out of bound due to a bug in arrangement utility
      const cards= document.getElementsByClassName("single-event");
      for (let i = 0; i < cards.length; i++) {
        const cardStart = cards[i].getAttribute("data-start")
        if(cardStart === "02:30"){
          cards[i].style.top = '1299px';
        }
        if(cardStart === "01:30"){
          cards[i].style.top = '1199px';
        }
      }
    // }

    // scrollToCurrentPosition();
  // }, [currentTime, currentTimeString]);
  });

  useEffect(() => {
    const dataPromise = fetchDataPromiseFromApi('artists');
    promiseHandling(dataPromise).then(response => {
      // Process artists to add asset URLs
      const processedArtists = response.items.map(artist => 
        addMatchingAssetURLToObject(artist, response.includes?.Asset || [])
      );
      setEventDataAndStagesArray(processedArtists);
    });
  }, [])

  useSetPageTitle(props.title);
  useSetPageScrolling(showDetail);

  const selectedArtistHandler = (selectedArtist) => {
    setShowDetail(true);
    setSelectedArtist(selectedArtist);
  }

  // All artists from Contentful
  const allArtists = eventDataAndStagesArray;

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
      {/*TODO: uncomment if you want to manually change the timestamp*/}
      {/*{*/}
      {/*  helperButtons({*/}
      {/*  currentTime: currentTime,*/}
      {/*  setCurrentTimeString: updateTimeString,*/}
      {/*  setCurrentTime: updateTime,*/}
      {/*  now: now})*/}
      {/*}*/}

      <div className={"page__content timetable-page__content"}>
        <div className={"page__title-wrapper"}>
          <h1 className={"page__title"}>Timetable</h1>
          { titleCurlyUnderlineDecoration() }
        </div>

        <div className="cd-schedule loading">

          {/*/!* The red 'now' line *!/{*/}
          {/*eventStarted && !eventEnded && (*/}
          {/*<div*/}
          {/*      id={"timeline-current-time-indicator"}*/}
          {/*      className={"current-timestamp-indicator"}*/}
          {/*      style={timelineTopStyleProperty(currentTime)}*/}
          {/*    />*/}
          {/*  )*/}
          {/*}*/}

          <div className="timeline">
            <ul>
              <li><span className={"timeline-indicator--hidden"}>13:00</span></li>
              {/*Generate the horizontal lines indicating every 30 minutes between timestamps*/}
              {
                generateTimestampList("13:30", "5:00")
                  .map((timestamp, index) => (
                    <li key={index}><span>{timestamp}</span></li>)
                  )
              }
            </ul>
          </div>

          <div className="events">
            <ul className="wrap">

              {
                // Generate all the columns according to the 'timetable.json' object list

                // eventDataAndStagesArray.forEach((separateDay, separateDayIndex) => {
                //   separateDay && separateDay.stages && separateDay.stages.map((dayStage, dayStageIndex) => {
                //     return (
                //         <TimetableColumn
                //             key={separateDayIndex + "-" + dayStageIndex}
                //             eventDate={separateDay.date}
                //             stage={dayStage[dayStageIndex]}
                //             // artists={column.artists}
                //             lowerColumnOpacity={hasDatePassed(objectToCompareNlDateStringAgainstNow(separateDay.date))}
                //             hasEventStarted={eventStarted}
                //             hasEventEnded={eventEnded}
                //             currentTimeString={currentTimeString}
                //         />
                //     );
                //   })
                // })

                data.map((column, index) => {
                  return (
                    <TimetableColumn
                      columnKey={`column-`+index}
                      eventDate={column.date}
                      stage={column.stage}
                      artists={column.artists}
                      lowerColumnOpacity={hasDatePassed(objectToCompareNlDateStringAgainstNow(column.date))}
                      hasEventStarted={eventStarted}
                      hasEventEnded={eventEnded}
                      currentTimeString={currentTimeString}
                      onArtistClick={selectedArtistHandler}
                      allArtists={allArtists}
                    />
                  );
                })
              }
            </ul>
          </div>

          {/*TODO: uncomment if you want a detail modal for a card*/}
          {/*<div className="event-modal">*/}
          {/*  <header className="header">*/}
          {/*    <div className="content">*/}
          {/*      <span className="event-date"/>*/}
          {/*      <h3 className="event-name"/>*/}
          {/*    </div>*/}

          {/*    <div className="header-bg"/>*/}
          {/*  </header>*/}

          {/*  <div className="body">*/}
          {/*    <div className="event-info"/>*/}
          {/*    <div className="body-bg"/>*/}
          {/*  </div>*/}

          {/*  <a href="#0" className="close">Close</a>*/}
          {/*</div>*/}

          {/*<div className="cover-layer"/>*/}
        </div>
      </div>
    </>
  );
};

export default Timetable;

Timetable.propTypes = {
  title: PropTypes.string.isRequired
}