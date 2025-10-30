import React, { useState } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Portal,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
} from "@chakra-ui/react";

export default function ItemDetail({ item, onUpdate, onClose }) {
  const [name, setName] = useState(item.name);
  const [group, setGroup] = useState(item.group);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(true);

  const handleClose = () => {
    setOpen(false);
    onClose();
  };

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
          <FormControl mb={3}>
            <FormLabel>Name</FormLabel>
            <Input value={name} onChange={e => setName(e.target.value)} />
          </FormControl>
          <FormControl>
            <FormLabel>Group</FormLabel>
            <Select value={group} onChange={e => setGroup(e.target.value)}>
              <option>Primary</option>
              <option>Secondary</option>
            </Select>
          </FormControl>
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
        <ModalFooter>
          <Button colorScheme="blue" onClick={save} isLoading={saving}>Save</Button>
          <Button onClick={handleClose} ml={2}>Cancel</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
