import { useEffect, useState } from 'react'
import { publicUrl } from '../utils/publicUrl'
import { safeUrl } from '../utils/safeHtml'
import { caseStudyLabel } from '../utils/caseStudyLabel'
import { youtubeEmbedUrl } from '../utils/youtube'
import { getProjectDistrict } from '../utils/districtUtils'
import './ProjectDetailPanel.css'

/**
 * Job-submission case study layout:
 * 1) Overview — pitch, role, hero, metrics
 * 2) My role — evidence of what you personally did
 * 3) Evidence — images, video, links
 */
function ProjectDetailPanel({ project, onClose, onViewOnMap }) {
  const gallery = project?.screenshots?.length
    ? project.screenshots
    : project?.screenshot
      ? [{ src: project.screenshot }]
      : []

  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (gallery.length < 2) return undefined
    const onKey = (event) => {
      if (event.key === 'ArrowRight') {
        setSlide((i) => (i + 1) % gallery.length)
      }
      if (event.key === 'ArrowLeft') {
        setSlide((i) => (i - 1 + gallery.length) % gallery.length)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [gallery.length])

  if (!project) return null

  const district = getProjectDistrict(project)
  const tags = project.tags ?? []
  const metrics = project.metrics ?? []
  const pitch =
    project.elevatorPitch || project.oneLinerProblem || project.popupBlurb || ''
  const roleLine = [project.role, project.roleAndTimeframe]
    .filter(Boolean)
    .join(' · ')
  const roleEvidence = project.roleEvidence || project.built || project.description
  const roleFocus = project.roleEvidenceFocus
  const outcome = project.outcome
  const hero = gallery[0]
  const evidenceShots = gallery
  const active = evidenceShots[slide] ?? evidenceShots[0]
  const liveHref = safeUrl(project.liveLink)
  const caseHref = safeUrl(project.caseStudyLink)
  const videoHref = safeUrl(project.videoUrl)
  const embedSrc = videoHref ? youtubeEmbedUrl(videoHref) : null
  const hasEvidenceLinks = Boolean(liveHref || caseHref || videoHref)

  function prevSlide() {
    setSlide((i) => (i - 1 + evidenceShots.length) % evidenceShots.length)
  }

  function nextSlide() {
    setSlide((i) => (i + 1) % evidenceShots.length)
  }

  return (
    <div className="project-detail-root" role="presentation">
      <button
        type="button"
        className="project-detail-backdrop"
        aria-label="Close project details"
        onClick={onClose}
      />
      <aside
        className="project-detail-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
      >
        <header className="project-detail-header">
          <div className="project-detail-header-copy">
            {project.roleAndTimeframe && (
              <p className="project-detail-eyebrow">{project.roleAndTimeframe}</p>
            )}
            <h2 id="project-detail-title" className="project-detail-title">
              {project.title}
            </h2>
            {district && (
              <p className="project-detail-meta">{district.name}</p>
            )}
          </div>
          <button
            type="button"
            className="project-detail-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </header>

        <div className="project-detail-body">
          <section className="project-detail-block" aria-labelledby="overview-heading">
            <h3 id="overview-heading" className="project-detail-block-title">
              1. Overview
            </h3>

            {roleLine && (
              <p className="project-detail-role">
                <span className="project-detail-role-label">Role</span>
                {roleLine}
              </p>
            )}

            {pitch && <p className="project-detail-pitch">{pitch}</p>}

            {hero && (
              <div className="project-detail-hero">
                <img
                  className="project-detail-hero-image"
                  src={publicUrl(hero.src)}
                  alt={hero.label ? `${project.title} — ${hero.label}` : project.title}
                />
              </div>
            )}

            {metrics.length > 0 && (
              <ul className="project-detail-metrics">
                {metrics.map((metric) => (
                  <li key={`${metric.label}-${metric.value}`}>
                    <span className="project-detail-metric-value">{metric.value}</span>
                    <span className="project-detail-metric-label">{metric.label}</span>
                  </li>
                ))}
              </ul>
            )}

            {tags.length > 0 && (
              <ul className="project-detail-tags">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            )}
          </section>

          {roleEvidence && (
            <section className="project-detail-block" aria-labelledby="role-heading">
              <h3 id="role-heading" className="project-detail-block-title">
                2. My role
              </h3>
              {roleFocus && (
                <p className="project-detail-focus">Stresses: {roleFocus}</p>
              )}
              <p className="project-detail-copy">{roleEvidence}</p>
              {outcome && (
                <p className="project-detail-copy project-detail-copy--outcome">
                  {outcome}
                </p>
              )}
            </section>
          )}

          <section className="project-detail-block" aria-labelledby="evidence-heading">
            <h3 id="evidence-heading" className="project-detail-block-title">
              3. Evidence
            </h3>

            {active && (
              <div className="project-slideshow" aria-roledescription="carousel">
                <div className="project-slideshow-stage">
                  <img
                    key={active.src}
                    className="project-slideshow-image"
                    src={publicUrl(active.src)}
                    alt={
                      active.label
                        ? `${project.title} — ${active.label}`
                        : project.title
                    }
                  />
                </div>

                <div className="project-slideshow-bar">
                  <p className="project-slideshow-label">
                    {active.label || 'Screenshot'}
                    {evidenceShots.length > 1 && (
                      <span>
                        {' '}
                        · {slide + 1}/{evidenceShots.length}
                      </span>
                    )}
                  </p>

                  {evidenceShots.length > 1 && (
                    <div className="project-slideshow-controls">
                      <button
                        type="button"
                        className="project-slideshow-nav"
                        onClick={prevSlide}
                        aria-label="Previous screenshot"
                      >
                        ‹
                      </button>
                      <div className="project-slideshow-dots" role="tablist">
                        {evidenceShots.map((shot, index) => (
                          <button
                            key={shot.src}
                            type="button"
                            role="tab"
                            aria-selected={index === slide}
                            aria-label={shot.label || `Screenshot ${index + 1}`}
                            className={`project-slideshow-dot${index === slide ? ' is-active' : ''}`}
                            onClick={() => setSlide(index)}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        className="project-slideshow-nav"
                        onClick={nextSlide}
                        aria-label="Next screenshot"
                      >
                        ›
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {embedSrc && (
              <div className="project-detail-video">
                <iframe
                  className="project-detail-video-frame"
                  src={embedSrc}
                  title={`${project.title} demo video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            )}

            {hasEvidenceLinks && (
              <ul className="project-detail-evidence-links">
                {liveHref && (
                  <li>
                    <a href={liveHref} target="_blank" rel="noreferrer">
                      Live site / try it →
                    </a>
                  </li>
                )}
                {caseHref && (
                  <li>
                    <a href={caseHref} target="_blank" rel="noreferrer">
                      {caseStudyLabel(caseHref)}
                    </a>
                  </li>
                )}
                {videoHref && (
                  <li>
                    <a href={videoHref} target="_blank" rel="noreferrer">
                      Demo video on YouTube →
                    </a>
                  </li>
                )}
              </ul>
            )}

            {project.evidenceNote && (
              <p className="project-detail-note">{project.evidenceNote}</p>
            )}

            {!active && !hasEvidenceLinks && !project.evidenceNote && (
              <p className="project-detail-note">
                Evidence links and media for this project are still being added.
              </p>
            )}
          </section>
        </div>

        <footer className="project-detail-footer">
          {liveHref && (
            <a
              className="project-detail-live"
              href={liveHref}
              target="_blank"
              rel="noreferrer"
            >
              Live site →
            </a>
          )}
          {caseHref && (
            <a
              className="project-detail-map"
              href={caseHref}
              target="_blank"
              rel="noreferrer"
            >
              {caseStudyLabel(caseHref)}
            </a>
          )}
          {onViewOnMap && (
            <button
              type="button"
              className="project-detail-map"
              onClick={onViewOnMap}
            >
              View on map
            </button>
          )}
          <button type="button" className="project-detail-dismiss" onClick={onClose}>
            Close
          </button>
        </footer>
      </aside>
    </div>
  )
}

export default ProjectDetailPanel
