import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Heading,
  Stack,
  Text,
  Spinner,
  Alert,
  AlertIcon,
  Card,
  CardHeader,
  CardBody,
  Flex,
  useToast,
} from "@chakra-ui/react";
import ItemDetail from "./ItemDetail";
import ItemForm from "./ItemForm";

const ENDPOINT = process.env.DJANGO_APP_ENDPOINT || "http://localhost:8000/api";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    setLoading(true);
    try {
      const res = await fetch(`${ENDPOINT}/items/`);
      const data = await res.json();
      setItems(data);
    } catch (err) {
      toast({
        title: "Failed to fetch items",
        status: "error",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  }
  
  async function updateItem(id, data) {
    const res = await fetch(`${ENDPOINT}/items/${id}/`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      fetchItems();
      setSelected(null);
      toast({ title: "Item updated", status: "success", duration: 2000 });
    } else {
      const body = await res.json();
      toast({ title: "Error updating item", description: JSON.stringify(body['non_field_errors'][0]), status: "error" });
    }
  }

  async function createItem(data) {
    const res = await fetch(`${ENDPOINT}/items/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.status === 201) {
      fetchItems();
      toast({ title: "Item created", status: "success", duration: 2000 });
    } else {
      const body = await res.json();
      toast({ title: "Error creating item", description: JSON.stringify(body['non_field_errors'][0]), status: "error" });
    }
  }

  return (
    <Box maxW="700px" mx="auto" mt={10} p={5}>
      <Heading mb={6} textAlign="center">
        Item Manager
      </Heading>

      <ItemForm onCreate={createItem} />

      {loading && (
        <Flex justify="center" mt={5}>
          <Spinner size="lg" />
        </Flex>
      )}

      {!loading && items.length === 0 && (
        <Alert status="info" mt={5}>
          <AlertIcon />
          No items found.
        </Alert>
      )}
      <Stack spacing={3} mt={5}>
        {items.map((it) => (
          <Card key={it.id} shadow="md" borderWidth="1px">
            <CardHeader fontWeight="bold">
              {it.name}{" "}
              <Text as="span" color="gray.500" fontSize="sm">
                ({it.group})
              </Text>
            </CardHeader>
            <CardBody pt={0}>
              <Button colorScheme="blue" size="sm" onClick={() => setSelected(it)}>
                View / Edit
              </Button>
            </CardBody>
          </Card>
        ))}
      </Stack>
      {selected && (
        <ItemDetail item={selected} onUpdate={updateItem} onClose={() => setSelected(null)} />
      )}
    </Box>
  );
}
