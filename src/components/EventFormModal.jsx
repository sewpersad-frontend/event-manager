import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  Input,
  Textarea,
  CheckboxGroup,
  Checkbox,
  Stack,
  Text,
  Box,
  useToast,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useEvents } from "../context/EventsContext.jsx";

export function EventFormModal({
  isOpen,
  onClose,
  mode = "create",
  eventToEdit = null,
}) {
  const { categories, addEvent, updateEvent } = useEvents();
  const toast = useToast();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [categoryIds, setCategoryIds] = useState([]);

  useEffect(() => {
    if (mode === "edit" && eventToEdit) {
      setTitle(eventToEdit.title);
      setDescription(eventToEdit.description);
      setImage(eventToEdit.image || "");
      setStartTime(eventToEdit.startTime);
      setEndTime(eventToEdit.endTime);
      setCategoryIds(eventToEdit.categoryIds.map(String));
    } else {
      setTitle("");
      setDescription("");
      setImage("");
      setStartTime("");
      setEndTime("");
      setCategoryIds([]);
    }
  }, [mode, eventToEdit, isOpen]);

  async function handleSubmit(e) {
    e.preventDefault();

    const payload = {
      title,
      description,
      image,
      startTime,
      endTime,
      categoryIds: categoryIds.map((id) => Number(id)),
    };

    try {
      if (mode === "create") {
        await addEvent(payload);
        toast({
          status: "success",
          title: "Event created",
        });
      } else {
        await updateEvent(eventToEdit.id, payload);
        toast({
          status: "success",
          title: "Event updated",
        });
      }
      onClose();
    } catch (err) {
      toast({
        status: "error",
        title: "Something went wrong",
        description: err.message,
      });
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent as="form" onSubmit={handleSubmit}>
        <ModalHeader>
          {mode === "create" ? "Add Event" : "Edit Event"}
        </ModalHeader>
        <ModalCloseButton />

        <ModalBody>

          {/* TITLE */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>Title *</Text>
            <Input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Box>

          {/* DESCRIPTION */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>Description *</Text>
            <Textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Box>

          {/* IMAGE */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>Image URL</Text>
            <Input
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </Box>

          {/* START TIME */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>Start Time *</Text>
            <Input
              type="datetime-local"
              required
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </Box>

          {/* END TIME */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>End Time *</Text>
            <Input
              type="datetime-local"
              required
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </Box>

          {/* CATEGORIES */}
          <Box mb={4}>
            <Text fontWeight="bold" mb={1}>Categories *</Text>

            <CheckboxGroup
              value={categoryIds}
              onChange={(values) => setCategoryIds(values)}
            >
              <Stack direction="row" wrap="wrap">
                {categories.map((cat) => (
                  <Checkbox key={cat.id} value={String(cat.id)}>
                    {cat.name}
                  </Checkbox>
                ))}
              </Stack>
            </CheckboxGroup>
          </Box>

        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="teal" type="submit">
            {mode === "create" ? "Save" : "Update"}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
