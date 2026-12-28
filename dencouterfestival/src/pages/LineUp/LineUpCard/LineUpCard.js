import React from 'react';
import "./LineUpCard.scss";

const classNameWithModifier = (className, modifier) => {
  return modifier ? className + " " + className + "--" + modifier : className;
}

const LineUpCard = (props) => {
  const festivaldag = props.artist.fields.festivaldag ? props.artist.fields.festivaldag.toLowerCase() : '';
  const festivalClass = festivaldag ? `festivaldag-${festivaldag}` : '';

  return (
    <>
      <div className={classNameWithModifier("artist-single", props.additionalClassName) + (festivalClass ? ` ${festivalClass}` : '')} onClick={props.onClick}>
        <div className="artist-image">
          <img className="artist-image-normal" width="200" src={props.artist.fields.foto.sys.url} alt={props.artist.fields.naam} title={props.artist.fields.naam}/>
          {/*<img className="artist-image-hover" width="200" src={props.artist.fields.foto.sys.url} alt={props.artist.fields.foto.sys.url}/>*/}
        </div>
        <div className="artist-overlay-top">
          <div className="inner">
            {
              props.showYear && <div className="artist-stage-name">{props.artist.fields.jaartal}</div>
            }
          </div>
        </div>

        <div className="artist-overlay-bottom">
          {props.artist.fields.naam !== "Stay Tuned" && <h2 className="artist-name">{props.artist.fields.naam}</h2>}
          {props.artist.fields.headliner && <span className="artist-headliner">Headliner</span>}

          {/*<div className="artist-social">*/}
          {/*  <a target="_blank" href="https://www.facebook.com/arminvanbuuren/" rel={"noopener noreferrer"}>*/}
          {/*    <i className="fab fa-facebook"></i>*/}
          {/*  </a>*/}
          {/*  <a target="_blank" href="https://twitter.com/arminvanbuuren" rel={"noopener noreferrer"}>*/}
          {/*    <i className="fab fa-twitter"></i>*/}
          {/*  </a>*/}
          {/*  <a target="_blank" href="https://soundcloud.com/arminvanbuuren" rel={"noopener noreferrer"}>*/}
          {/*    <i className="fab fa-soundcloud"></i>*/}
          {/*  </a>*/}
          {/*  <a target="_blank" href="https://www.instagram.com/arminvanbuuren/" rel={"noopener noreferrer"}>*/}
          {/*    <i className="fab fa-instagram"></i>*/}
          {/*  </a>*/}
          {/*  <a title="Website" target="_blank" href="http://www.arminvanbuuren.com" rel={"noopener noreferrer"}>*/}
          {/*    <i className="fas fa-globe"></i>*/}
          {/*  </a>*/}
          {/*</div>*/}
        </div>
      </div>
    </>
  )
};

LineUpCard.defaultProps = {
  showYear: true
};

export default LineUpCard;