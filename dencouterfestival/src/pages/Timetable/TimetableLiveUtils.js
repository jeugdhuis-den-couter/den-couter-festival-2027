export const timelineTopStyleProperty = (timeString) => {
  const pixels = timestampToPixels(timeString)
  return {top: pixels}
}

function timestampToPixels(timeString) {
  const startPixels = 100;
  const pixelsPerHour = 100;
  const startTime = "13:30";
  const pixelsPerMinute = pixelsPerHour / 60;
  const timeMinutes = getTotalMinutesBetween(startTime, timeString);

  if (timeString === "00:00") {return `1150px`;}
  if (isBetween(timeString, "05:01", "13:29")) {return `${startPixels}px`;}
  let minutesOffset = timeMinutes - getTotalMinutesBetween(startTime, startTime.split(':')[0] + ':00');

  return `${startPixels + minutesOffset * pixelsPerMinute - 50}px `;
}

function isBetween(time, startTime, endTime) {
  return (time >= startTime && time <= endTime) || time === startTime || time === endTime;
}

function getTotalMinutesBetween(startTime, endTime) {
  const [startHour, startMinute] = startTime.split(":");
  const [endHour, endMinute] = endTime.split(":");
  let totalMinutesBetween = 0;

  if (endHour >= startHour) {
    totalMinutesBetween = (parseInt(endHour) - parseInt(startHour)) * 60;
    totalMinutesBetween += parseInt(endMinute) - parseInt(startMinute);
  } else {
    totalMinutesBetween = (parseInt(endHour) + 24 - parseInt(startHour)) * 60;
    totalMinutesBetween -= parseInt(startMinute);
    totalMinutesBetween += parseInt(endMinute);
  }

  return totalMinutesBetween;
}

export function scrollToCurrentPosition() {
  const element = document.querySelector('#timeline-current-time-indicator');
  if (element) {
    const elementRect = element.getBoundingClientRect();
    const absoluteElementTop = elementRect.top + window.pageYOffset;
    const middle = absoluteElementTop - (window.innerHeight / 2);
    window.scrollTo({
      top: middle,
      behavior: 'smooth'
    });
  }
}
