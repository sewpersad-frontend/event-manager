// src/components/Navigation.jsx
import {
  Box,
  Flex,
  Heading,
  Spacer,
  Button,
  HStack,
  useDisclosure,
} from "@chakra-ui/react";
import { NavLink } from "react-router-dom";
import { MdAdd } from "react-icons/md";
import { EventFormModal } from "./EventFormModal.jsx";
import { ColorModeToggle } from "./ColorModeToggle.jsx"; // 🌙 import toegevoegd

export function Navigation() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Box
        bg="white"
        _dark={{ bg: "gray.900", borderColor: "gray.700" }} // 🌙 Dark mode styling
        borderBottom="1px"
        borderColor="gray.200"
        px={4}
        py={3}
      >
        <Flex maxW="6xl" mx="auto" align="center" gap={4}>
          <Heading size="md">Event Manager</Heading>

          <HStack spacing={4}>
            <NavLink to="/events">Events</NavLink>
            <NavLink to="/about">About</NavLink>
          </HStack>

          <Spacer />

          {/* 🌙 Dark mode toggle */}
          <ColorModeToggle />

          <Button
            leftIcon={<MdAdd />}
            colorScheme="teal"
            onClick={onOpen}
            ml={2}
          >
            Add Event
          </Button>
        </Flex>
      </Box>

      {/* Modal voor nieuw event */}
      <EventFormModal isOpen={isOpen} onClose={onClose} mode="create" />
    </>
  );
}
