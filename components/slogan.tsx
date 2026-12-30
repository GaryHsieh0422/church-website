export default function Slogan() {
  return (
    <section className="slogan" aria-labelledby="slogan-title">
      <div className="slogan-inner">
        <p className="slogan-kicker">中國基督教播道會雅博堂</p>
        <h1 id="slogan-title" className="slogan-title">
          一生的恩惠
        </h1>
        <div className="slogan-rule" aria-hidden="true">
          <span />
          <svg width="12" height="18" viewBox="0 0 12 18" fill="currentColor">
            <path d="M5 0h2v6h5v2H7v10H5V8H0V6h5V0z" />
          </svg>
          <span />
        </div>
        <p className="slogan-line">生命建立，固本培元</p>
      </div>
      <a className="slogan-more" href="#timetable">
        崇拜時間
        <span aria-hidden="true">↓</span>
      </a>
      <svg
        className="slogan-hills"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#7ec9b8"
          opacity="0.45"
          d="M0 96 210 58 390 92 610 34 860 88 1100 28 1280 72 1440 46 1440 160 0 160Z"
        />
        <path
          fill="#1f6f66"
          opacity="0.28"
          d="M0 118 250 78 470 112 720 70 960 118 1180 82 1440 112 1440 160 0 160Z"
        />
      </svg>
    </section>
  );
}
