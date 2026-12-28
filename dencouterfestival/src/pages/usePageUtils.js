import { useEffect } from "react";

export function useSetPageTitle(title){
  return (
    useEffect(() => {
      document.title = title || "Den Couter Festival";
    }, [title])
  )
}

export function useSetPageScrolling(hidden){
  return (
    useEffect(() => {
      hidden? document.body.style.overflow = "hidden" : document.body.style.overflow = "auto";
    }, [hidden])
  )
}

export const titleCurlyUnderlineDecoration = () => {
  return(
    <div className={"pages__title-line"}>
      <svg xmlns="http://www.w3.org/2000/svg" id="Layer_2" data-name="Layer 2" viewBox="0 0 368.89 17.8">
        <g>
          <polygon points="22.13 0 0 2.46 .44 6.43 22.35 4 105.81 4.28 136.64 4.41 161.41 17.8 166.34 6.6 197.17 6.86 240.94 11.35 241.11 11.33 310.24 6.5 368.56 11.21 368.89 7.22 310.26 2.49 310.11 2.5 241.01 7.33 197.3 2.86 163.73 2.58 159.5 12.22 137.66 .41 22.13 0"/>
        </g>
      </svg>
    </div>
  )
}