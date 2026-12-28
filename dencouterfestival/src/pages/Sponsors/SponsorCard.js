import React from 'react';
import "./SponsorCard.scss";
import { Link } from "react-router-dom";
import { determineSponsorCardClassNameModifier } from "./SponsorUtils";

const blockName = "sponsors__section__sponsor";

const SponsorCard = (props) => {
  const classNameModifier = determineSponsorCardClassNameModifier(props.sponsorObject.fields.sponserBedrag);

  return (
    <Link
      to={props.sponsorObject.fields.websiteUrl}
      title={props.sponsorObject.fields.naam}
      target={"_blank"}
      rel={"noopener noreferrer"}
      className={blockName + "__link"}>
      <img
        className={blockName + " " + blockName + "--" + classNameModifier}
        src={props.sponsorObject.fields.foto.sys.url}
        alt={"Sponsor: " + props.sponsorObject.fields.naam}
      />
    </Link>
  );
};

export default SponsorCard;