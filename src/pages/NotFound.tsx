// The not-found page: a notice circle for an address the site has no page for.
const NotFound = () => (
  <div className="content content--center">
    <div className="section__container">
      <div className="section__content section__content--notice">
        <div>
          <h1>404</h1>
          <p>A forgotten space between spaces.</p>
          <p><a href="/">Return to homepage</a></p>
        </div>
      </div>
    </div>
  </div>
);

export default NotFound;
