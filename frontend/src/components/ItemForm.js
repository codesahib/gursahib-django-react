import React, { useState } from "react";
import { Button, Flex, Input, Select } from "@chakra-ui/react";

const GROUPS = ["Primary", "Secondary"];

export default function ItemForm({ onCreate }) {
  const [name, setName] = useState("");
  const [group, setGroup] = useState(GROUPS[0]);

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ name, group });
    setName("");
  }

  return (
    <form onSubmit={submit}>
      <Flex gap={3} mb={4}>
        <Input
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          bg="white"
        />
        <Select value={group} onChange={(e) => setGroup(e.target.value)} bg="white">
          {GROUPS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </Select>
        <Button colorScheme="teal" type="submit">
          Add
        </Button>
      </Flex>
    </form>
  );
}
