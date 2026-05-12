export default function EventCard({
  event,
  deleteEvent
}) {

  return (

    <div className="event-card">

      <h2>{event.name}</h2>

      <p><strong>Date:</strong> {event.date}</p>

      <p><strong>Time:</strong> {event.time}</p>

      <p><strong>Location:</strong> {event.location}</p>

      <p>{event.description}</p>

      <button
        onClick={() => deleteEvent(event.id)}
      >
        Delete Event
      </button>

    </div>

  );
}