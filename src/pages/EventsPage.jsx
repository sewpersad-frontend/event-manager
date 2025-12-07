import { useEvents } from "../context/EventsContext.jsx";
import {
  Box,
  Input,
  SimpleGrid,
  Text,
  Checkbox,
  Stack,
  Skeleton,
} from "@chakra-ui/react";
import { useState } from "react";
import { EventCard } from "../components/EventCard.jsx";

export default function EventsPage() {
  const { events, categories, loading, error } = useEvents();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState([]);

  function toggleCategory(id) {
    setFilter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const filtered = events.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      filter.length === 0 || e.categoryIds.some((id) => filter.includes(id));
    return matchesSearch && matchesCategory;
  });

  return (
    <Box
      p={5}
      color="gray.900"
      _dark={{ color: "gray.100" }}
      bg="transparent"
    >
      {/* Title */}
      <Text
        fontSize="3xl"
        fontWeight="bold"
        mb={5}
        color="gray.800"
        _dark={{ color: "gray.100" }}
      >
        All Events
      </Text>

      {/* Search Input */}
      <Input
        placeholder="Search events by title..."
        mb={5}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        bg="white"
        _dark={{ bg: "gray.700", color: "white", borderColor: "gray.600" }}
      />

      {/* Category Filters */}
      <Stack direction="row" mb={5} spacing={6}>
        {categories.map((c) => (
          <Checkbox
            key={c.id}
            isChecked={filter.includes(c.id)}
            onChange={() => toggleCategory(c.id)}
            color="gray.800"
            _dark={{
              color: "gray.200",
              "& .chakra-checkbox__control": {
                borderColor: "gray.400",
              },
            }}
          >
            {c.name}
          </Checkbox>
        ))}
      </Stack>

      {/* Error Message */}
      {error && <Text color="red.300">Error: {error}</Text>}

      {/* Loading Skeleton */}
      {loading ? (
        <SimpleGrid columns={[1, 2, 3]} spacing={5}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton
              key={i}
              height="250px"
              borderRadius="md"
              startColor="gray.100"
              endColor="gray.300"
              _dark={{ startColor: "gray.700", endColor: "gray.600" }}
            />
          ))}
        </SimpleGrid>
      ) : filtered.length === 0 ? (
        <Text color="gray.600" _dark={{ color: "gray.400" }}>
          No events found…
        </Text>
      ) : (
        <SimpleGrid columns={[1, 2, 3]} spacing={5}>
          {filtered.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </SimpleGrid>
      )}
    </Box>
  );
}
