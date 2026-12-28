import { addMatchingAssetURLToObject } from "../../API/ContentfulHelpers";
import SponsorCard from "./SponsorCard";
import React from "react";

export const fetchSponsorsCreateObjectAndAddResultToSetter = (setter, data) => {
  setter(createSponsorObjectWithArtistsAndImages(data));
}

const createSponsorObjectWithArtistsAndImages = (data) => {
  let sponsorObject = {
    50:[],
    100:[],
    250:[],
    500:[],
    1000:[]
  }
  const sponsors = data.items;
  const assets = data.includes.Asset;
  sponsors.forEach(sponsor => {
    if (sponsor.fields.jaar === 2026 && sponsor.fields.zichtbaar === true) {
      const newSponsorObjectWithAssetUrl = addMatchingAssetURLToObject(sponsor, assets)
      sponsorObject = addSponsorToDesiredList(newSponsorObjectWithAssetUrl, sponsorObject);
    }
  });
  return sponsorObject;
}

const addSponsorToDesiredList = (sponsor, allSponsorsObject) => {
  allSponsorsObject[sponsor.fields.sponserBedrag].push(sponsor);
  return allSponsorsObject;
}

export const determineSponsorCardClassNameModifier = (size) => {
  switch (size){
    case 50: return ("size-1");
    case 100: return ("size-2");
    case 250: return ("size-3");
    case 500: return ("size-4");
    case 1000: return ("size-5");
    default : return ("size-1");
  }
}

export const renderSponsorCardList = (sponsors, list) => {
  return (
      <div className={"sponsors__section__sponsors"}>
        {
            sponsors[list] && sponsors[list].map((sponsor, index) => {
              return (
                  <SponsorCard
                      key={"sponsor-" + index}
                      sponsorObject={sponsor}
                  />
              )
            })
        }
      </div>
  )
}