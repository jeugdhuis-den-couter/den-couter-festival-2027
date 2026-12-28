import {addMatchingAssetURLToObject} from "../../API/ContentfulHelpers";

export const fetchArtistsCreateObjectAndAddResultToSetter = (setter, data) => {
  setter(createArtistObjectWithArtistsAndImages(data));
}

const createArtistObjectWithArtistsAndImages = (data) => {
  let artistObject = {
    spotlights: [],
    artistsThisYear: [],
    artistsPreviousYears: []
  };
  const artists = data.items;
  const assets = data.includes.Asset;
  artists.forEach(artist => {
    const newArtistObjectWithAssetUrl = addMatchingAssetURLToObject(artist, assets)
    artistObject = addArtistToDesiredList(newArtistObjectWithAssetUrl, artistObject)
  });
  return artistObject;
}

export const fetchDataAndStagesObjectAndAddResultToSetter = (setter, data) => {
  setter(createDataAndStagesArray(data));
}
const createDataAndStagesArray = (data) => {
  return data.items[0].fields.eventDataAndStages;
}

const addArtistToDesiredList = (artist, allArtistsObject) =>{
  const thisYear = new Date().getFullYear();
  if(artist.fields.spotlight && artist.fields.jaartal === thisYear){
    allArtistsObject.spotlights.push(artist);
  } else if(artist.fields.jaartal < thisYear){
    allArtistsObject.artistsPreviousYears.push(artist);
  } else if(artist.fields.jaartal === thisYear && !artist.fields.spotlight){
    allArtistsObject.artistsThisYear.push(artist);
  }
  return allArtistsObject;
}