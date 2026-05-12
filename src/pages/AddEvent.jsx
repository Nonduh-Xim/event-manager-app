import { useState, useContext } from "react";
import { EventContext } from "../context/EventContext";

function AddEvent() {

  const { events, setEvents } = useContext(EventContext);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      name,
      date,
      location,
    };

    setEvents([...events, newEvent]);

    console.log(newEvent);

    // Clear inputs after submit
    setName("");
    setDate("");
    setLocation("");
  };

  return (
    <div className="container">

      <h1>Add Event</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button type="submit">
          Add Event
        </button>

      </form>

    </div>
  );
}

export default AddEvent;