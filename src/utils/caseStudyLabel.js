/** Label for caseStudyLink CTAs based on destination. */
export function caseStudyLabel(url) {
  if (!url) return 'Write-up →'
  try {
    const host = new URL(url).hostname.replace(/^www\./, '')
    if (host === 'devpost.com' || host.endsWith('.devpost.com')) return 'Devpost →'
    if (host === 'github.com' || host.endsWith('.github.io')) return 'View repo →'
  } catch {
    // fall through
  }
  return 'Write-up →'
}
