import React from "react";

export const timestamps = ["08:59", "10:30", "13:00", "13:30", "13:59", "14:00", "14:01", "14:02", "14:54", "14:55", "14:56", "14:57", "14:58", "14:59", "15:00", "15:01", "15:02", "15:03", "15:04", "15:05", "15:06", "17:00", "17:29", "17:30", "17:31", "17:59", "18:00", "18:01", "18:02", "18:03", "18:04", "18:29","18:30", "18:31", "18:32", "18:33","18:59", "19:00", "19:01", "19:29", "19:30", "19:31", "19:59", "20:00", "20:01", "20:29", "20:30", "20:31", "20:59", "21:00", "21:01", "21:29", "21:30", "21:31", "21:59", "22:00", "22:01", "22:29", "22:30", "22:31", "22:59", "23:00", "23:01", "23:29", "23:30", "23:31", "23:59", "00:00", "00:01", "00:29", "00:30", "00:31", "00:59", "01:00", "01:01", "01:29", "01:30", "01:31", "01:59", "02:00", "02:01","02:29","02:30", "02:31", "02:59", "03:00", "03:01", "03:29", "03:30", "03:31", "03:59", "04:00", "04:01", "04:29", "04:30", "04:31", "04:59", "05:00", "05:01"]
// export const timestamps = ["23:31", "23:59", "00:00", "00:01", "00:29", "00:30", "00:31", "00:59", "01:00", "01:01", "01:29", "01:30", "01:31", "01:59", "02:00", "02:01","02:29","02:30", "02:31", "02:59", "03:00", "03:01", "03:29", "03:30", "03:31", "03:59", "04:00", "04:01", "04:29", "04:30", "04:31", "04:59", "05:00", "05:01"]


// Buttons that can be used to change the timestamp manually
export function helperButtons(props){
  return (
    <div className={"simulate-buttons"}>
      <button onClick={() => changeTimestampManually("up", props)}>MOVE UP</button>
      <div><span>{props.currentTime}</span></div>
      <button onClick={() => changeTimestampManually("down", props)}>MOVE DOWN</button>
    </div>
  )
}

// Development function to move timestamps manually with the helperButtons
function changeTimestampManually(direction, props){


  // helper function to set a new time in the state
  function convertAndSetNewTimeString(now, newTime) {
    let [newHours, newMinutes] = newTime.split(':');
    if(newHours < 12){
      newHours += 1;
    }
    const newTimeString = now.getFullYear() + "/" + (now.getMonth() + 1 )+ "/" + (newHours < 12 ? now.getDate() + 1 : now.getDate()) + " " + newHours + ":" + newMinutes;
    props.setCurrentTimeString(newTimeString);
    props.setCurrentTime(newTime);
  }


  const timestampIndex = timestamps.indexOf(props.currentTime);
  if(timestampIndex === -1){
    props.setCurrentTime(timestamps[32])
  } else {
    if(direction === "up"){
      const newTime = (timestampIndex === 0 ? timestamps[timestamps.length - 1] : timestamps[timestampIndex - 1]);
      convertAndSetNewTimeString(props.now, newTime);
    } else if(direction === "down"){
      const newTime = (timestampIndex === timestamps.length - 1 ? timestamps[0] : timestamps[timestampIndex + 1]);
      convertAndSetNewTimeString(props.now, newTime);
    }
  }
}