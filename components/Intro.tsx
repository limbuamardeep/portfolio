import { Logo } from "./Logo";

const NAME = "AMARDEEP LIMBU";
const GLYPHS = "7F#A09$E3B%C5D8&1X4K@6";
const ROLL = 7;

// Runs before paint: plays once per session, and only when the visit starts on the homepage.
const gate = `try{if(location.pathname==="/"&&!sessionStorage.getItem("intro")){sessionStorage.setItem("intro","1");var d=document.documentElement;d.dataset.intro="play";setTimeout(function(){delete d.dataset.intro},2600)}}catch(e){}`;

export function Intro() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: gate }} />
      <div className="intro" aria-hidden="true">
        <div className="intro-door" />
        <div className="intro-door" />
        <Logo className="intro-logo" />
        <p className="intro-name">
          {Array.from(NAME, (letter, index) => (
            <span key={index} className="intro-letter">
              <span>
                {letter !== " " &&
                  Array.from({ length: ROLL }, (_, step) => (
                    <i key={step}>{GLYPHS[(index * 5 + step * 3) % GLYPHS.length]}</i>
                  ))}
                {letter !== " " && <b>{letter}</b>}
              </span>
            </span>
          ))}
        </p>
      </div>
    </>
  );
}
