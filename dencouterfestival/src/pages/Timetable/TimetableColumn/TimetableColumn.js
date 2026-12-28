import React from 'react';
import { getCardsAndPassedState } from "../TimeTableUtils";
import {convertNlDateStringToGenericDateString} from "../TimetableLiveUtilsMillis";

const TimetableColumn = (props) => {
  const eventDateString= convertNlDateStringToGenericDateString(props.eventDate);
  const artistCards = getCardsAndPassedState({
      artists: props.artists,
      currentTimeString: props.currentTimeString,
      eventDateString: eventDateString,
      hasEventStarted: props.hasEventStarted,
      hasEventEnded: props.hasEventEnded,
      columnKey: props.columnKey,
      onArtistClick: props.onArtistClick,
      allArtists: props.allArtists
    }
  );
  const classNameWithOpacityModifier = props.lowerColumnOpacity && !props.hasEventEnded ? "events-group events-group--lower-opacity" : "events-group";

  return (
    <li className={classNameWithOpacityModifier}>
      <div className="top-info">
        <span>{props.eventDate}</span>
      </div>
      <div className="top-info top-info--stage">
        <span>{props.stage}</span>
      </div>
      <ul>
        {artistCards}
      </ul>
    </li>
  );
};

export default TimetableColumn;