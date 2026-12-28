import React, { useMemo } from 'react';
import "./TimetableCard.scss";
import { getFullDateString } from "../TimetableLiveUtilsMillis";

const TimetableCard = (props) => {
  const {playing, passed} = useMemo(() => {
    if (props.currentTimeString && props.hasEventStarted) {
      const [startHour, startMinute] = props.start.split(":").map(Number);
      const [endHour, endMinute] = props.end.split(":").map(Number);

      const currentDate = new Date(props.currentTimeString);
      const startDate = new Date(getFullDateString(props.eventDateString, props.start, startHour <= 12, startHour, startMinute));
      const endDate = new Date(getFullDateString(props.eventDateString, props.end, endHour <= 12, endHour, endMinute));

      const currentTimeMillis = currentDate.getTime();
      const startTimeMillis = startDate.getTime();
      const endTimeMillis = endDate.getTime();

      return {
        playing: currentTimeMillis >= startTimeMillis && currentTimeMillis < endTimeMillis,
        passed: currentTimeMillis >= endTimeMillis
      }
    }

    return {}
  }, [props.currentTimeString, props.start, props.end, props.eventDateString, props.hasEventStarted])

  const className = useMemo(() => {
    const defaultClassName = "single-event";
    if (playing) {
      return defaultClassName + " single-event--now-playing";
    } else if (passed && !props.hasEventEnded) {
      return defaultClassName + " single-event--lower-opacity";
    } else {
      return defaultClassName;
    }
  }, [playing, passed, props.hasEventEnded]);

  return (
    <li className={className} data-start={props.start} data-end={props.end} data-event={"event-" + props.color} style={props.artist?.fields?.foto?.sys?.url ? {backgroundImage: `url(${props.artist.fields.foto.sys.url})`} : {}}>
      <a href="#0" onClick={(e) => { if (props.onClick) { e.preventDefault(); props.onClick(); } }}>
        <em className="event-name">{props.name}</em>
      </a>
    </li>
  );
};

export default TimetableCard;