import { createContext, useContext, useEffect, useState } from "react";

const EventsContext = createContext();

export function EventsProvider({ children }) {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Ophalen van events & categories
  async function loadData() {
    try {
      setLoading(true);

      const eventsRes = await fetch("http://localhost:3000/events");
      const categoriesRes = await fetch("http://localhost:3000/categories");

      if (!eventsRes.ok || !categoriesRes.ok) {
        throw new Error("Failed to fetch data");
      }

      setEvents(await eventsRes.json());
      setCategories(await categoriesRes.json());
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Event toevoegen
  async function addEvent(event) {
    await fetch("http://localhost:3000/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    });
    await loadData();
  }

  // Event bijwerken
  async function updateEvent(id, updatedData) {
    await fetch(`http://localhost:3000/events/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    await loadData();
  }

  // Event verwijderen
  async function deleteEvent(id) {
    await fetch(`http://localhost:3000/events/${id}`, {
      method: "DELETE",
    });
    await loadData();
  }

  // 1 keer laden bij start
  useEffect(() => {
    loadData();
  }, []);

  return (
    <EventsContext.Provider
      value={{
        events,
        categories,
        loading,
        error,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  return useContext(EventsContext);
}
