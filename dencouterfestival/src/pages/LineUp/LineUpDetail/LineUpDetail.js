import React from 'react';
import './LineUpDetail.scss';
import PageArtwork from "../../../components/PageArtwork/PageArtwork";

const LineUpDetail = (props) => {
  return (
    <div className={"detail"}>
      <section className={"detail__wrapper"}>
        <div className={"detail__overlay"} onClick={props.onHide}/>
        <button className={"detail__close-button"} onClick={props.onHide}>
          <svg className={"detail__close-button-svg"} xmlns="http://www.w3.org/2000/svg" id="Layer_2" viewBox="0 0 100 100">
            <path d="m97.04,17.08c3.9-3.9,3.9-10.25,0-14.15s-10.25-3.9-14.15,0l-32.89,32.92L17.08,2.96C13.17-.94,6.83-.94,2.93,2.96s-3.9,10.25,0,14.15l32.92,32.89L2.96,82.92c-3.9,3.9-3.9,10.25,0,14.15s10.25,3.9,14.15,0l32.89-32.92,32.92,32.89c3.9,3.9,10.25,3.9,14.15,0s3.9-10.25,0-14.15l-32.92-32.89,32.89-32.92Z"/>
          </svg>
        </button>
        <div className={"detail__content"}>
          <PageArtwork panel/>
          <img
            className={"detail-content__header"}
            src={props.selectedArtist.fields.foto.sys.url}
            alt={props.selectedArtist.fields.naam}
            title={props.selectedArtist.fields.naam}
          />
          <div className={"detail-content__wrapper"}>
            <h2 className={"detail-content__title"}>{props.selectedArtist.fields.naam}</h2>
            {(props.selectedArtist.fields.festivaldag || props.selectedArtist.fields.stage) && (
              <div className={"detail-content__festival-info"}>
                {props.selectedArtist.fields.festivaldag && (
                  <span className={"detail-content__festivaldag"}>{props.selectedArtist.fields.festivaldag}</span>
                )}
                {props.selectedArtist.fields.festivaldag && props.selectedArtist.fields.stage && (
                  <svg className={"detail-content__separator"} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z"/>
                  </svg>
                )}
                {props.selectedArtist.fields.stage && (
                  <span className={"detail-content__stage"}>{props.selectedArtist.fields.stage}</span>
                )}
              </div>
            )}
            <p className={"detail-content__description"}>
              {props.selectedArtist.fields.beschrijving}
            </p>
            {props.selectedArtist.fields.instagram && (
              <div className="detail-content__social">
                <a target="_blank" href={props.selectedArtist.fields.instagram.startsWith('http') ? props.selectedArtist.fields.instagram : `https://www.instagram.com/${props.selectedArtist.fields.instagram}`} rel={"noopener noreferrer"}>
                  <i className="fab fa-instagram"></i>  <span className={"detail-content__social-name"}>{props.selectedArtist.fields.instagram.replace('https://www.instagram.com/', '').replace('https://instagram.com/', '').replace('/', '').split('?')[0]}</span>
                </a>
              </div>
            )}
            {props.selectedArtist.fields.spotify && (
              <div className="detail-content__social">
                <a target="_blank" href={props.selectedArtist.fields.spotify} rel={"noopener noreferrer"}>
                  <i className="fab fa-spotify"></i>  <span className={"detail-content__social-name"}>{props.selectedArtist.fields.naam}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LineUpDetail;