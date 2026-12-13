import { sessions, showSessionRows } from '../../content/site'
import Icon from '../ui/Icon'

export default function UpcomingSessions() {
  if (!showSessionRows) {
    return (
      <section id="sessions" className="section sessions-section container" aria-labelledby="sessions-heading">
        <h2 id="sessions-heading">Upcoming Sessions</h2>
        <p className="section-description">
          We’re planning our next online networking sessions. Dates and booking details will be announced here.
        </p>
      </section>
    )
  }

  return <section id="sessions" className="section sessions-section container" aria-labelledby="sessions-heading">
    <div className="section-heading flex flex-wrap items-end justify-between gap-4">
      <h2 id="sessions-heading">Upcoming sessions in 2027</h2>
      <span className="format-note"><Icon name="video" /> Online sessions</span>
    </div>
    <p className="section-description">Book your place at an upcoming online networking session.</p>
    <ul className="session-list">
      {sessions.map((session, index) => <li className="session-row" key={session.theme}>
        <span className="session-icon"><Icon name={session.icon} /></span>
        <div className="session-title"><span className="session-number">0{index + 1}</span><h3>{session.theme}</h3></div>
        <div className="session-date">
          <time dateTime={session.startAt}>{session.date}</time>
          <span className="session-time">{session.time}</span>
        </div>
        <a className="session-booking" href={session.registrationUrl} aria-label={`Register on Luma for ${session.theme}`}>
          Register on Luma <Icon name="arrow" />
        </a>
      </li>)}
    </ul>
    <p className="schedule-note">All times are Sydney time (AEDT). Registration is handled on Luma.</p>
  </section>
}
