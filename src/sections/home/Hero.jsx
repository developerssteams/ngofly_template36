import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="hero">
      <span className="hero__beam" aria-hidden="true" />
      <div className="container hero__in">
        <div className="hero__copy">
          <span className="eyebrow">Verified causes · Transparent impact</span>
          <h1>Every person deserves food, shelter and <em>dignity.</em></h1>
          <p className="hero__lead">We reach people in need with food, education and a way back to a stable life. Your donation goes straight to the cause you choose.</p>
          <div className="row"><Link to="/campaigns" className="btn btn--accent">Donate now</Link><a href="#how" className="btn btn--line-light">How it works</a></div>
        </div>
        <div className="hero__stage">
          <div className="hero__photo" data-slider="" data-interval="5000">
            <div data-slider-track="">
              <img src="/assets/images/schoolgirls.jpg" alt="Smiling schoolgirls holding their textbooks" className="is-active" style={{ objectPosition: '35% center' }} />
              <img src="/assets/images/girls-reading.jpg" alt="Three girls reading a book together" style={{ objectPosition: 'center' }} />
              <img src="/assets/images/women-group.jpg" alt="Women of a community group sitting together in a circle" style={{ objectPosition: '62% center' }} />
            </div>
          </div>
          <a href="#monthly" className="hero__over"><span className="label">Give monthly</span><b>₹500</b><span>a month keeps a child in class. Change or stop any time.</span></a>
          <div className="slider__dots" aria-hidden="true"><i className="is-active" /><i /><i /></div>
        </div>
      </div>
      <ul className="hero__strip container">
        <li><b>80G</b> tax receipt on every donation</li>
        <li><b>100%</b> of your chosen cause, no hidden cuts</li>
        <li><b>Updates</b> with photos from the field</li>
      </ul>
    </section>
  );
}
