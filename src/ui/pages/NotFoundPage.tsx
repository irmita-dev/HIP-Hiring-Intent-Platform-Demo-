import { Link } from "react-router-dom";
import { Shell } from "../components/layout/Shell";

export function NotFoundPage() {
  return (
    <Shell>
      <div className="card cardShadow reveal" style={{ maxWidth: 860, margin: "0 auto" }}>
        <div className="stack" style={{ gap: 12 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill">Error</span>
            <span className="pill pillAccent">404</span>
          </div>

          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em", margin: 0 }}>
            Page not found
          </h1>

          <p className="lead">
            The page doesn’t exist. If you expected it to, the demo is likely out of sync — resetting the seeded roles may help.
          </p>

          <div className="rule" style={{ margin: "10px 0" }} />

          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <Link to="/" className="button buttonPrimary">
              Back home
            </Link>
            <Link to="/jobs" className="button">
              Jobs
            </Link>
            <Link to="/reset" className="button">
              Reset & seed roles
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  );
}