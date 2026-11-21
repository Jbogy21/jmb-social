import IntroSkip from "./IntroSkip";
import { siteConfig } from "@/lib/data";

// The decision script that adds `intro-active` lives in the root layout so it runs
// once per page load (React will not run scripts rendered during navigation).
export default function Intro() {
  return (
    <>
      <div className="intro-overlay" aria-hidden="true">
        <span className="intro-veil" />
        <div className="intro-mark">
          <p className="intro-word">
            <span className="intro-letter">J</span>
            <span className="intro-letter">M</span>
            <span className="intro-letter">B</span>
          </p>
          <span className="intro-line" />
          <p className="intro-caption">Social · {siteConfig.descriptor}</p>
        </div>
      </div>
      <IntroSkip />
    </>
  );
}
