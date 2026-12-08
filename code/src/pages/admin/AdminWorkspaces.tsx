import { ArrowUpRight, BriefcaseBusiness, BookOpen, LayoutDashboard } from 'lucide-react'

const trackerUrl = 'https://docs.google.com/spreadsheets/d/1SqNeojYY-66LJqVkG6x77rHsv-ewzh38jpOwYYvJGbo/edit'

export function AdminWorkspaces() {
  return (
    <section className="admin-workspaces" aria-labelledby="admin-workspaces-title">
      <div className="admin-workspaces-heading">
        <div>
          <span className="admin-workspaces-kicker">PERSONAL WORKSPACE</span>
          <h2 id="admin-workspaces-title">Your workspaces</h2>
          <p>Quick access to portfolio management, career tracking and design references.</p>
        </div>
        <span className="admin-workspaces-count">03 AREAS</span>
      </div>

      <div className="admin-workspaces-grid">
        <article className="admin-workspace-card is-current">
          <div className="admin-workspace-topline">
            <span className="admin-workspace-icon"><LayoutDashboard size={19} aria-hidden="true" /></span>
            <span className="admin-workspace-status"><span /> CURRENT</span>
          </div>
          <div className="admin-workspace-copy">
            <h3>Portfolio Admin</h3>
            <p>Manage the public portfolio, projects, media, profile and site settings.</p>
          </div>
          <div className="admin-workspace-bottom">
            <span>Website CMS</span>
            <span className="admin-workspace-current">You are here</span>
          </div>
        </article>

        <a className="admin-workspace-card" href={trackerUrl} target="_blank" rel="noopener noreferrer">
          <div className="admin-workspace-topline">
            <span className="admin-workspace-icon"><BriefcaseBusiness size={19} aria-hidden="true" /></span>
            <span className="admin-workspace-status"><span /> PRIVATE SHEET</span>
          </div>
          <div className="admin-workspace-copy">
            <h3>Careers Job Tracker</h3>
            <p>Keep applications, interviews, follow-ups and career priorities organized.</p>
          </div>
          <div className="admin-workspace-bottom">
            <span>Google Sheets</span>
            <span className="admin-workspace-link">Open tracker <ArrowUpRight size={15} aria-hidden="true" /></span>
          </div>
        </a>

        <article className="admin-workspace-card admin-workspace-reference">
          <div className="admin-workspace-topline">
            <span className="admin-workspace-icon"><BookOpen size={19} aria-hidden="true" /></span>
            <span className="admin-workspace-status">REFERENCE LIBRARY</span>
          </div>
          <div className="admin-workspace-copy">
            <h3>Portfolio References</h3>
            <p>A growing collection of portfolio examples and ideas for future iterations.</p>
          </div>
          <div className="admin-workspace-bottom">
            <span>Bailal Ayoub · Initial reference</span>
            <a className="admin-workspace-link" href="https://www.bailalayoub.com/" target="_blank" rel="noopener noreferrer">
              Explore site <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
