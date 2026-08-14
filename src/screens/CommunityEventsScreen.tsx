import React, { useState } from "react";

type EventItem = {
  id: number;
  month: string;
  day: string;
  title: string;
  meta: string;
  status?: "Going" | "RSVP";
  attendees: number;
  past?: boolean;
};

const initialEvents: EventItem[] = [
  {
    id: 1,
    month: "AUG",
    day: "15",
    title: "UNILAG Weekend Cup",
    meta: "🏆 Tournament · EA FC 26 · 6:00 PM",
    status: "Going",
    attendees: 27,
  },
  {
    id: 2,
    month: "AUG",
    day: "20",
    title: "CODM Squad Night",
    meta: "🎮 Casual meetup · 8:00 PM",
    status: "RSVP",
    attendees: 14,
  },
  {
    id: 3,
    month: "JUL",
    day: "28",
    title: "Midweek Clash Cup",
    meta: "🏆 Tournament · Clash Royale · Ended",
    attendees: 0,
    past: true,
  },
];

export default function CommunityEventsScreen(): JSX.Element {
  const [events, setEvents] = useState(initialEvents);

  const toggleRsvp = (id: number) => {
    setEvents((current) =>
      current.map((event) => {
        if (event.id !== id || event.past) return event;

        const going = event.status === "Going";

        return {
          ...event,
          status: going ? "RSVP" : "Going",
          attendees: going
            ? Math.max(0, event.attendees - 1)
            : event.attendees + 1,
        };
      })
    );
  };

  return (
    <main className="community-events-screen">
      <header className="events-topbar">
        <button className="icon-button" aria-label="Go back">
          ←
        </button>

        <h1>Events</h1>

        <button className="icon-button" aria-label="Create event">
          ＋
        </button>
      </header>

      <nav className="events-tabs" aria-label="Community sections">
        <button className="events-tab">Feed</button>
        <button className="events-tab">Chat</button>
        <button className="events-tab active">Events</button>
        <button className="events-tab">Leaderboard</button>
      </nav>

      <section className="events-content">
        <h2>UPCOMING</h2>

        {events
          .filter((event) => !event.past)
          .map((event) => (
            <article className="event-card" key={event.id}>
              <div className="event-date">
                <span>{event.month}</span>
                <strong>{event.day}</strong>
              </div>

              <div className="event-details">
                <h3>{event.title}</h3>
                <p>{event.meta}</p>

                <div className="event-footer">
                  {event.status === "Going" ? (
                    <button
                      className="going-button"
                      onClick={() => toggleRsvp(event.id)}
                    >
                      Going
                    </button>
                  ) : (
                    <button
                      className="rsvp-button"
                      onClick={() => toggleRsvp(event.id)}
                    >
                      RSVP
                    </button>
                  )}

                  <span>{event.attendees} going</span>
                </div>
              </div>
            </article>
          ))}

        <h2 className="past-heading">PAST</h2>

        {events
          .filter((event) => event.past)
          .map((event) => (
            <article className="event-card past" key={event.id}>
              <div className="event-date">
                <span>{event.month}</span>
                <strong>{event.day}</strong>
              </div>

              <div className="event-details">
                <h3>{event.title}</h3>
                <p>{event.meta}</p>
              </div>
            </article>
          ))}
      </section>
    </main>
  );
}

export const communityEventsStyles = `
.community-events-screen {
  min-height: 100dvh;
  background: #0B0D12;
  color: #EDEFF5;
  font-family: Inter, system-ui, sans-serif;
  overflow-y: auto;
}

.events-topbar {
  position: sticky;
  top: 0;
  z-index: 20;
  height: 58px;
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(11, 13, 18, .95);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid #262B39;
}

.events-topbar h1 {
  margin: 0;
  font-size: 14px;
  font-weight: 700;
}

.icon-button {
  width: 38px;
  height: 38px;
  border: 1px solid #262B39;
  border-radius: 12px;
  background: #191D28;
  color: #EDEFF5;
  font-size: 19px;
  cursor: pointer;
}

.events-tabs {
  position: sticky;
  top: 58px;
  z-index: 15;
  display: flex;
  gap: 20px;
  padding: 0 20px;
  background: #0B0D12;
  border-bottom: 1px solid #262B39;
  overflow-x: auto;
}

.events-tab {
  flex: 0 0 auto;
  padding: 13px 0 11px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: #565D72;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.events-tab.active {
  color: #EDEFF5;
  border-bottom-color: #6C5CE7;
}

.events-content {
  padding: 14px 18px 30px;
}

.events-content h2 {
  margin: 0 0 9px;
  color: #8B92A7;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .04em;
}

.event-card {
  display: flex;
  min-height: 104px;
  margin-bottom: 12px;
  overflow: hidden;
  border: 1px solid #262B39;
  border-radius: 16px;
  background: #12151D;
}

.event-date {
  width: 62px;
  flex: 0 0 62px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #191D28;
}

.event-date span {
  color: #6C5CE7;
  font-size: 9.5px;
  font-weight: 800;
  letter-spacing: .04em;
}

.event-date strong {
  margin-top: 2px;
  font-size: 22px;
  line-height: 1;
}

.event-details {
  min-width: 0;
  flex: 1;
  padding: 13px 14px;
}

.event-details h3 {
  margin: 0;
  font-size: 13px;
  line-height: 1.3;
}

.event-details p {
  margin: 5px 0 0;
  color: #8B92A7;
  font-size: 10.5px;
  line-height: 1.4;
}

.event-footer {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.event-footer > span {
  color: #565D72;
  font-size: 10.5px;
}

.going-button,
.rsvp-button {
  padding: 7px 12px;
  border-radius: 10px;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
}

.going-button {
  border: 1px solid #00D9A355;
  background: #00D9A322;
  color: #00D9A3;
}

.rsvp-button {
  border: 1px solid #262B39;
  background: #191D28;
  color: #EDEFF5;
}

.past-heading {
  margin-top: 20px !important;
}

.event-card.past {
  opacity: .55;
}

.event-card.past .event-details {
  padding-top: 16px;
}

@media (min-width: 700px) {
  .community-events-screen {
    max-width: 520px;
    margin: 0 auto;
    border-left: 1px solid #262B39;
    border-right: 1px solid #262B39;
  }
}
`;

