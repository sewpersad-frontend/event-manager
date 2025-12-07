// src/components/EventCard.jsx
import { Box, Image, Heading, Text, Stack, Badge } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import { useEvents } from "../context/EventsContext.jsx";
import { formatEventRange } from "../utils/dateUtils.js";

// Convert categoryIds → category names
function mapCategoryIdsToNames(categoryIds, categories) {
  return categoryIds
    .map((id) => categories.find((c) => c.id === id)?.name)
    .filter(Boolean);
}

// Determine event status
function getEventStatus(endTime) {
  const now = new Date();
  const end = new Date(endTime);
  return end < now ? "past" : "upcoming";
}

export function EventCard({ event }) {
  const navigate = useNavigate();
  const { categories } = useEvents();

  const categoryNames = mapCategoryIdsToNames(event.categoryIds, categories);
  const status = getEventStatus(event.endTime);

  return (
    <Box
      bg="white"
      borderRadius="md"
      boxShadow="sm"
      overflow="hidden"
      cursor="pointer"
      _hover={{ boxShadow: "md", transform: "translateY(-2px)" }}
      transition="all 0.15s"
      onClick={() => navigate(`/events/${event.id}`)}
    >
      {event.image && (
        <Image
          src={event.image}
          alt={event.title}
          objectFit="cover"
          w="100%"
          h="150px"
        />
      )}

      <Box p={3}>
        {/* Title + Status Badge */}
        <Stack direction="row" justify="space-between" align="center" mb={1}>
          <Heading size="sm">{event.title}</Heading>
          <Badge
            colorScheme={status === "past" ? "gray" : "green"}
            variant="subtle"
          >
            {status === "past" ? "PAST" : "UPCOMING"}
          </Badge>
        </Stack>

        <Text fontSize="sm" noOfLines={2}>
          {event.description}
        </Text>

        <Text fontSize="xs" mt={2} color="gray.500">
          {formatEventRange(event.startTime, event.endTime)}
        </Text>

        <Stack direction="row" spacing={1} mt={2} wrap="wrap">
          {categoryNames.map((name) => (
            <Badge key={name} colorScheme="teal">
              {name}
            </Badge>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
