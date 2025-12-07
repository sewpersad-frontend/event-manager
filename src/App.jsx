// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { Box, Container } from "@chakra-ui/react";

import EventsPage from "./pages/EventsPage.jsx";
import EventPage from "./pages/EventPage.jsx";
import { AboutPage } from "./pages/AboutPage.jsx";
import { Navigation } from "./components/Navigation.jsx";

export default function App() {
  return (
    <Box minH="100vh" bg="gray.50" _dark={{ bg: "gray.900" }}>
      <Navigation />
      <Container maxW="6xl" py={6}>
        <Routes>
          <Route path="/" element={<Navigate to="/events" />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </Container>
    </Box>
  );
}
