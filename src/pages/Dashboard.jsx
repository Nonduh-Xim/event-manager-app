import { useContext } from "react";
import { EventContext } from "../context/EventContext";

export default function Dashboard() {

  const { events, setEvents } = useContext(EventContext);
  const deleteEvent = (indexToDelete) => {
  const updatedEvents = events.filter(
    (_, index) => index !== indexToDelete
  );

  setEvents(updatedEvents);
};

 return(
  <div className="container">

  <h1>Dashboard</h1>

  {events.map((event, index) => (

    <div key={index} className="event-card">

      <h3>{event.name}</h3>

      <p>{event.date}</p>

      <p>{event.location}</p>

      <button
        onClick={() => {
          const updatedEvents = events.filter(
            (_, i) => i !== index
          );

          setEvents(updatedEvents);
        }}
      >
        Delete
      </button>

    </div>
  ))}

</div>
 );
}