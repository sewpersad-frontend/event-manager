// src/pages/EventPage.jsx
import {
  Box,
  Button,
  Heading,
  Image,
  Stack,
  Text,
  Badge,
  useDisclosure,
  useToast,
} from "@chakra-ui/react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEvents } from "../context/EventsContext.jsx";
import { EventFormModal } from "../components/EventFormModal.jsx";
import { formatEventRange } from "../utils/dateUtils.js";

export default function EventPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { events, categories, deleteEvent } = useEvents();

  const event = events.find((e) => e.id === Number(id));
  const editModal = useDisclosure();

  if (!event) return <Text>Event not found...</Text>;

  // Category names
  const eventCategories = event.categoryIds
    .map((cid) => categories.find((c) => c.id === cid)?.name)
    .filter(Boolean);

  // Status badge
  const now = new Date();
  const past = new Date(event.endTime) < now;

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this event?")) return;

    await deleteEvent(event.id);
    toast({ status: "success", title: "Event deleted" });
    navigate("/events");
  }

  return (
    <Box maxW="700px" mx="auto" mt={10} p={5}>
      <Image src={event.image} borderRadius="md" mb={5} />

      <Stack direction="row" align="center" justify="space-between">
        <Heading>{event.title}</Heading>
        <Badge colorScheme={past ? "gray" : "green"}>
          {past ? "PAST" : "UPCOMING"}
        </Badge>
      </Stack>

      <Text mt={3}>{event.description}</Text>

      <Text fontWeight="bold" mt={3}>
        {formatEventRange(event.startTime, event.endTime)}
      </Text>

      <Stack direction="row" mt={4} wrap="wrap">
        {eventCategories.map((c) => (
          <Badge key={c} colorScheme="teal">
            {c}
          </Badge>
        ))}
      </Stack>

      <Stack direction="row" mt={6}>
        <Button colorScheme="teal" onClick={editModal.onOpen}>
          Edit
        </Button>
        <Button colorScheme="red" onClick={handleDelete}>
          Delete
        </Button>
        <Link to="/events">
          <Button variant="outline">Back</Button>
        </Link>
      </Stack>

      <EventFormModal
        isOpen={editModal.isOpen}
        onClose={editModal.onClose}
        mode="edit"
        eventToEdit={event}
      />
    </Box>
  );
}
