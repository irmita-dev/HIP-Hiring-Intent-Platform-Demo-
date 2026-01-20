import { Link } from "react-router-dom";
import { jobsService } from "../composition/jobsService";
import { useAsync } from "../hooks/useAsync";
import { Shell } from "../components/layout/Shell";
import { JobCard } from "../components/jobs/JobCard";

export function JobsListPage() {
  const state = useAsync(() => jobsService.getJobList.execute(), []);

  return (
    <Shell>
      {/* Header */}
      <div
        className="row"
        style={{
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div className="stack" style={{ gap: 10, maxWidth: 860 }}>
          <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
            <span className="pill">Internal</span>
            <span className="pill pillAccent">Jobs</span>
          </div>

          <h1 className="h2" style={{ fontSize: 28, letterSpacing: "-0.02em", margin: 0 }}>
            Roles ranked by intent
          </h1>

          <p className="lead">
            Roles are sorted by deterministic intent signals. Low-intent roles should feel suspicious by default — because
            they waste candidate time.
          </p>
        </div>

        <div className="row" style={{ gap: 10 }}>
          <Link to="/jobs/new" className="button buttonPrimary">
            Create role
          </Link>
        </div>
      </div>

      <div className="rule" style={{ margin: "18px 0" }} />

      {/* States */}
      {state.status === "loading" && <p className="lead">Loading roles…</p>}

      {state.status === "error" && (
        <div className="card cardSoft" style={{ borderColor: "rgba(239, 68, 68, 0.22)", background: "rgba(239, 68, 68, 0.04)" }}>
          <div className="kicker">Load failed</div>
          <div className="cardTitle" style={{ fontSize: 18 }}>
            Could not load roles
          </div>
          <p className="lead" style={{ marginTop: 8 }}>
            {state.error.message}
          </p>
          <div className="row" style={{ marginTop: 14 }}>
            <Link to="/reset" className="button">
              Reset & seed roles
            </Link>
            <Link to="/jobs/new" className="button buttonPrimary">
              Create role
            </Link>
          </div>
        </div>
      )}

      {state.status === "success" && state.data.items.length === 0 && (
        <div className="card">
          <div className="kicker">Empty state</div>
          <div className="cardTitle">No roles yet</div>
          <p className="lead" style={{ marginTop: 8, maxWidth: 720 }}>
            Create a role to see intent scoring and enforcement in action — or seed the demo to get low/medium/high intent
            examples instantly.
          </p>

          <div className="row" style={{ marginTop: 14, flexWrap: "wrap" }}>
            <Link to="/jobs/new" className="button buttonPrimary">
              Create first role
            </Link>
            <Link to="/reset" className="button">
              Reset & seed roles
            </Link>
          </div>
        </div>
      )}

      {state.status === "success" && state.data.items.length > 0 && (
        <div className="stack" style={{ gap: 12 }}>
          {/* Small toolbar row */}
          <div
            className="row"
            style={{
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div className="row" style={{ gap: 10, flexWrap: "wrap" }}>
              <span className="pill">Sorted: intent score</span>
              <span className="pill">Total: {state.data.items.length}</span>
            </div>

            <Link to="/reset" className="button">
              Reset & seed roles
            </Link>
          </div>

          {/* List */}
          <div className="stack" style={{ gap: 10 }}>
            {state.data.items.map((item) => (
              <JobCard key={item.jobId} jobId={item.jobId} title={item.title} status={item.status} intent={item.intent} />
            ))}
          </div>
        </div>
      )}
    </Shell>
  );
}