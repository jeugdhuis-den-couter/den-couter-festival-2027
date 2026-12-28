import React, { useEffect, useRef, useState } from 'react';
import './PageArtwork.scss';

const areas = ['top', 'left', 'bottom', 'center', 'corner'];

// Beweegt dit vlak op dit moment naar rechts (1) of naar links (-1)?
const currentDirection = (stripes) => {
  const { currentIteration, direction } = stripes.effect.getComputedTiming();
  const startsToRight = direction === 'alternate';
  return (currentIteration % 2 === 0) === startsToRight ? 1 : -1;
}

// Laat elk vlak vloeiend versnellen in de richting waarin het beweegt zolang 'rushing' waar is,
// en daarna weer uitbollen
const useStripeRush = (rushing) => {
  const patternRef = useRef(null);
  const speedsRef = useRef({});

  useEffect(() => {
    const speeds = speedsRef.current;
    const rushes = [];

    patternRef.current.querySelectorAll('.page__artwork-rush').forEach((element, index) => {
      const [animation] = element.getAnimations?.() ?? [];
      const [stripes] = element.firstElementChild.getAnimations?.() ?? [];
      if (!animation || !stripes) return; // bv. als de bezoeker minder beweging wil

      const speed = speeds[index] ?? 0;
      if (!rushing && speed === 0) return;
      // Nog aan het uitbollen? Dan verder in dezelfde richting, zodat het vlak niet abrupt omkeert
      const direction = Math.abs(speed) > 0.05 ? Math.sign(speed) : currentDirection(stripes);

      // Ver van het begin starten, op dezelfde plaats in het patroon: zo is er ook ruimte om terug te lopen
      const { duration } = animation.effect.getComputedTiming();
      animation.currentTime = (animation.currentTime ?? 0) % duration + 10000 * duration;
      rushes.push({ index, element, animation, target: rushing ? direction : 0 });
    });
    if (rushes.length === 0) return;

    let previousTime;
    let frame;

    const step = (time) => {
      const elapsed = previousTime === undefined ? 0 : time - previousTime;
      previousTime = time;
      let finished = true;

      rushes.forEach(({ index, element, animation, target }) => {
        let speed = speeds[index] ?? 0;
        speed += (target - speed) * (1 - Math.exp(-elapsed / 300));
        if (Math.abs(target - speed) < 0.01) speed = target;
        else finished = false;
        speeds[index] = speed;
        // Hoe sneller, hoe dunner de gekleurde strepen (zie --speed in PageArtwork.scss)
        element.style.setProperty('--speed', Math.abs(speed).toFixed(3));

        if (speed === 0) {
          animation.pause();
          return;
        }
        animation.playbackRate = speed;
        if (animation.playState !== 'running') animation.play();
      });
      if (!finished) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [rushing]);

  return patternRef;
}

// Staat de muis op een element met het attribuut data-stripe-rush, zoals de ticketknoppen?
// Enkel voor de muis: op een touchscreen zou het effect na een tik blijven hangen
const useRushHovered = () => {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onPointerOver = (event) => {
      setHovered(event.pointerType === 'mouse' && Boolean(event.target.closest('[data-stripe-rush]')));
    };
    const onPointerLeave = () => setHovered(false);

    document.addEventListener('pointerover', onPointerOver);
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    return () => {
      document.removeEventListener('pointerover', onPointerOver);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return hovered;
}

// vivid: volle kleuren zonder donkere laag, panel: enkel achter het artiestenpaneel rechts
const PageArtwork = ({ vivid = false, panel = false }) => {
  const patternRef = useStripeRush(useRushHovered());
  const className = "page__artwork" + (vivid ? " page__artwork--vivid" : "") + (panel ? " page__artwork--panel" : "");

  return (
    <>
      <div className={className} aria-hidden={true}>
        <div className={"page__artwork-pattern"} ref={patternRef}>
          {areas.map((area) => (
            <div key={area} className={`page__artwork-area page__artwork-area--${area}`}>
              <div className={"page__artwork-rush"}>
                <div className={"page__artwork-stripes"}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
);
};

export default PageArtwork;