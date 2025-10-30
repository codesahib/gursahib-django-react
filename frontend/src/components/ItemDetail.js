import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
} from "@chakra-ui/react";

export default function ItemDetail({ item, onUpdate, onClose }) {
  // Local state for editable fields
  const [name, setName] = useState(item.name);
  const [group, setGroup] = useState(item.group);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(true);

  // Close modal and notify parent
  const handleClose = () => {
    setOpen(false);
    onClose();
  };

  // Handle save click — call parent update and close on success
  async function save() {
    setSaving(true);
    await onUpdate(item.id, { name, group });
    setSaving(false);
    handleClose();
  }

  return (
    <Modal isOpen={open} onClose={handleClose}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit Item</ModalHeader>
        <ModalBody>
          {/* Editable name field */}
          <FormControl mb={3}>
            <FormLabel>Name</FormLabel>
            <Input value={name} onChange={e => setName(e.target.value)} />
          </FormControl>

          {/* Editable group dropdown */}
          <FormControl mb={3}>
            <FormLabel>Group</FormLabel>
            <Select value={group} onChange={e => setGroup(e.target.value)}>
              <option>Primary</option>
              <option>Secondary</option>
            </Select>
          </FormControl>

          {/* Read-only timestamps to prevent manual edits */}
          <FormControl mb={3}>
            <FormLabel>Created At</FormLabel>
            <Input
              value={new Date(item.created_at).toLocaleString()}
              isReadOnly
              variant="filled"
            />
          </FormControl>
          <FormControl>
            <FormLabel>Updated At</FormLabel>
            <Input
              value={new Date(item.updated_at).toLocaleString()}
              isReadOnly
              variant="filled"
            />
          </FormControl>
        </ModalBody>

        {/* Footer actions */}
        <ModalFooter>
          <Button
            colorScheme="blue"
            onClick={save}
            isLoading={saving}
          >
            Save
          </Button>
          <Button onClick={handleClose} ml={2}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
