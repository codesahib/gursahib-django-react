import React, { useEffect, useState } from "react";
import { Button, Flex, Input, Select, Spinner, Text } from "@chakra-ui/react";

// fallback groups in case API fails
const DEFAULT_GROUPS = ["Primary", "Secondary"];

export default function ItemForm({ onCreate }) {
  const [name, setName] = useState("");
  const [group, setGroup] = useState(DEFAULT_GROUPS[0]);
  const [groups, setGroups] = useState(DEFAULT_GROUPS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  function setDefaultGroups(){
    setGroups(DEFAULT_GROUPS); 
    setGroup(DEFAULT_GROUPS[0]);
  }
  useEffect(() => {
    async function loadGroups() {
      try {
        const res = await fetch("http://localhost:8000/api/groups/");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.length > 0) {
          setGroups(data.map((g) => g.name));
          setGroup(data[0].name); // default to first group
        } else {
          setDefaultGroups() // fallback if API returns empty
        }
      } catch (err) {
        console.error("Failed to load groups:", err);
        setError("Could not load groups from backend, using defaults");
        setDefaultGroups() // fallback groups
      } finally {
        setLoading(false);
      }
    }
    loadGroups();
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate({ name, group });
    setName("");
  }

  if (loading) return <Spinner size="lg" />;

  return (
    <form onSubmit={submit}>
      <Flex gap={3} mb={4}>
        <Input
          placeholder="Enter item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          bg="white"
          required
        />

        <Select
          value={group}
          onChange={(e) => setGroup(e.target.value)}
          bg="white"
        >
          {groups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </Select>

        <Button colorScheme="teal" type="submit">
          Add
        </Button>
      </Flex>

      {/* show error message if API failed but fallback is used */}
      {error && <Text color="orange.500">{error}</Text>}
    </form>
  );
}
