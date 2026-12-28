// Convert "Vrijdag 14 april" into "2023/04/14"
export function convertNlDateStringToGenericDateString(nlDateString) {
  const currentYear = new Date().getFullYear();
  // eslint-disable-next-line no-unused-vars
  const [dayOfWeek, dayOfMonth, monthName] = nlDateString.split(' ');
  const month = getMonthNumber(monthName.toLowerCase());
  return `${currentYear}/${month.toString().padStart(2, '0')}/${dayOfMonth.padStart(2, '0')}`;
}

function getMonthNumber(monthName) {
  switch (monthName.toLowerCase()) {
    case 'januari': return 1;
    case 'februari': return 2;
    case 'maart': return 3;
    case 'april': return 4;
    case 'mei': return 5;
    case 'juni': return 6;
    case 'juli': return 7;
    case 'augustus': return 8;
    case 'september': return 9;
    case 'oktober': return 10;
    case 'november': return 11;
    case 'december': return 12;
    default: throw new Error(`Invalid month name: ${monthName}`);
  }
}

// Because items after midnight are shown underneath the same day column, we should check whether it's already the
// next day so the calendar doesn't think they are timestamps for today as they would technically already have passed
export function getFullDateString(dateEvent, timestamp, nextDay, hours, minutes){
  const eventDateObject = new Date(dateEvent)
  eventDateObject.setHours(hours, minutes, 0, 0)
  if(nextDay){
    eventDateObject.setDate(eventDateObject.getDate() + 1);
  }
  return eventDateObject.getFullYear() + "/" + (eventDateObject.getUTCMonth() + 1) + "/" + eventDateObject.getDate() + " " + hours + ":" + minutes;
}

//Convert a dutch time string e.g. "Zaterdag 1 april" into a milliseconds number. add this to an object that contains both the current time as milliseconds and the comparable time in milliseconds.
export const objectToCompareNlDateStringAgainstNow = (NlDateString) => {
  const now = new Date();
  const comparableTime = new Date(convertNlDateStringToGenericDateString(NlDateString));
  now.setHours(0, 0, 0, 0);
  comparableTime.setHours(0, 0, 0, 0);
  return {
    nowMillis: now.getTime(),
    comparedTimeMillis: comparableTime.getTime()
  }
}

export const hasDatePassed = (objectWithComparableTimes) => {
  return objectWithComparableTimes.nowMillis > objectWithComparableTimes.comparedTimeMillis;
}

export const hasEventStarted = (objectWithComparableTimes) => {
  return objectWithComparableTimes.nowMillis >= objectWithComparableTimes.comparedTimeMillis;
}

export const hasEventEnded = (objectWithComparableTimes) => {
  return objectWithComparableTimes.comparedTimeMillis < objectWithComparableTimes.nowMillis;
}

