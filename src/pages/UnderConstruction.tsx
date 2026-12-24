// The notice the home page shows while SITE_LIVE is off (utils/site.config.ts).
const UnderConstruction = () => (
  <div className="content content--center">
    <div className="section__container">
      <div className="section__content section__content--notice">
        <div>
          <h1 id="section-construction">Under Construction</h1>
          <p>Exciting updates coming soon!</p>
        </div>
      </div>
    </div>
  </div>
);

export default UnderConstruction;
