import { createContext, useState } from "react";

export const EventContext = createContext();

function EventProvider({ children }) {

  const [events, setEvents] = useState([]);

  return (
    <EventContext.Provider value={{ events, setEvents }}>
      {children}
    </EventContext.Provider>
  );
}

export default EventProvider;