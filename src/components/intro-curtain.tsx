// Plays once per browser session on a hard load of the home page. The `intro-play` class is set
// before first paint, and cleared after the sequence, by the inline script in the root layout.
export function IntroCurtain() {
  return (
    <div className="intro-curtain" aria-hidden="true">
      <div className="intro-panel intro-panel-top" />
      <div className="intro-panel intro-panel-bottom" />
      <div className="intro-mark">
        <img src="/images/logo.png" alt="" className="intro-logo" />
        <span className="intro-rule" />
        <span className="intro-tag">LAND TO LANDMARK</span>
      </div>
    </div>
  );
}
