const spaceId = 'sb2nw5x4mj7p';
const environmentId = 'master';
const accessToken = '-ie9SEicAXEHlJ6t39Rdngkn7rYSUOCJ7U1-QiPsbbQ';

const baseURL = `https://cdn.contentful.com/spaces/${spaceId}/environments/${environmentId}/entries?access_token=${accessToken}`

const artistsURL = `${baseURL}&order=fields.volgordeRangschikking,fields.naam&content_type=artiest`;
const dataAndStagesURL = `${baseURL}&fields.EventDataAndStages&content_type=dcfEventData`;
const sponsorsUrl = `${baseURL}&order=-fields.sponserBedrag&content_type=sponser`;

export async function promiseHandling(promise) {
  try {
    return await promise;
  } catch (error) {
    return [];
  }
}

export async function fetchDataPromiseFromApi(contentType){
  let chosenUrl = "";
  switch (contentType){
    case 'artists': chosenUrl = artistsURL;break;
    case 'dataAndStages': chosenUrl = dataAndStagesURL;break;
    case 'sponsors': chosenUrl = sponsorsUrl;break;
    default : chosenUrl = artistsURL;
  }
  return await fetch(chosenUrl).then((response) => response.json());
}

/* An object only contains the ID to the matching asset, this function searches the corresponding asset URL and adds it to the object itself */
export function addMatchingAssetURLToObject(object, allAssets){
  const objectAssetId = object.fields.foto.sys.id;
  const matchingAsset = allAssets.find(singleObject => {return singleObject.sys.id === objectAssetId});
  const matchingAssetUrl = matchingAsset === undefined ? "" : matchingAsset.fields.file.url;
  let newObject = object;
  newObject.fields.foto.sys.url = matchingAssetUrl
  return newObject;
}