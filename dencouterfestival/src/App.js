import './App.scss';
import HomePage from './pages/Homepage/Homepage'
import { Navigate, Routes, Route } from 'react-router-dom';
import React, {useEffect, useState} from "react";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Info from "./pages/Info/Info";
import Sponsors from "./pages/Sponsors/Sponsors";
import LineUp from "./pages/LineUp/LineUp";
import ReactGA from 'react-ga';
// import Timetable from "./pages/Timetable/Timetable";
import {
    fetchArtistsCreateObjectAndAddResultToSetter
} from "./pages/LineUp/LineUpUtils";
import {
  fetchDataPromiseFromApi,
  promiseHandling
} from "./API/ContentfulHelpers";
import {fetchSponsorsCreateObjectAndAddResultToSetter} from "./pages/Sponsors/SponsorUtils";
import WallOfFame from "./pages/WallOfFame";

const TRACKING_ID = "G-5VW67HGVC2"; // OUR_TRACKING_ID
ReactGA.initialize(TRACKING_ID);

function App() {
  const [sponsors, setSponsors] = useState({});
  const [artistObject, setArtistObject] = useState({
    spotlights: [],
    artistsThisYear: [],
    artistsPreviousYears: []
  });

  useEffect(() => {
    const dataPromise = fetchDataPromiseFromApi('artists');
    promiseHandling(dataPromise).then(response => fetchArtistsCreateObjectAndAddResultToSetter(setArtistObject, response));
  }, [])

  useEffect(() => {
    const dataPromise = fetchDataPromiseFromApi('sponsors');
    promiseHandling(dataPromise).then(response => fetchSponsorsCreateObjectAndAddResultToSetter(setSponsors, response));
  }, [])

  return (
    <div className={"app"}>
      <Header/>
      <Routes>
        <Route path={"/"} element={<HomePage title={"Home - Den Couter Festival"}/>}/>
        <Route path={"/info"} element={<Info title={"Info - Den Couter Festival"}/>}/>
        <Route path={"/sponsors"} element={<Sponsors title={"Sponsors - Den Couter Festival"} sponsors={sponsors}/>}/>
        <Route path={"/line-up"} element={<LineUp title={"Line-up - Den Couter Festival"} artists={artistObject}/>}/>
        {/* Timetable verborgen tot het programma van 2027 vastligt. Terugzetten: deze route, de import
            hierboven en de link in components/Header/HeaderUtils.js; de regel met Navigate mag dan weg. */}
        {/*<Route path={"/timetable"} element={<Timetable title={"Timetable - Den Couter Festival"} artists={artistObject}/>}/>*/}
        <Route path={"/timetable"} element={<Navigate to={"/"} replace/>}/>
        <Route path={"/wall-of-fame"} element={<WallOfFame title={"Wall of fame - Den Couter Festival"} artists={artistObject}/>}/>
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;
