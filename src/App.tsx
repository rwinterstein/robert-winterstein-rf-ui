import { useState } from "react";
import Nav from "./components/Nav";
import Event from "./components/Event";

import type { EventType } from "./shared.types";

import data from "../src/sample-data.json";

function App() {
  const [selectedEvent, setSelectedEvent] = useState<EventType>(data.events[0]);

  const setEvent = (id: number) => {
    const sEvent: EventType = data.events.find((d) => d.id === id)!;
    setSelectedEvent(sEvent);
  };

  return (
    <>
      <Nav onSetSelection={(s: number) => setEvent(s)} />
      <Event selectedEvent={selectedEvent} />
    </>
  );
}

export default App;
