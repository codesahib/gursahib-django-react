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

// Define the backend endpoint
const ENDPOINT = process.env.DJANGO_APP_ENDPOINT || "http://localhost:8000/api";

export default function ItemList() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  // Fetch the items on initial render
  useEffect(() => {
    fetchItems();
  }, []);

  async function fetchItems() {
    setLoading(true);
    try {
      const res = await fetch(`${ENDPOINT}/items/`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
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
  
  // Function to update items.
  async function updateItem(id, data) {
    try{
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
    catch (err) {
      toast({
        title: "Network error",
        description: "Check network connection",
        status: "error",
        duration: 3000,
      });
    }
  }

  // Function to create items.
  async function createItem(data) {
    try{
      const res = await fetch(`${ENDPOINT}/items/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        fetchItems();
        toast({ title: "Item created", status: "success", duration: 2000 });
      } else {
        const body = await res.json();
        toast({ title: "Error creating item", description: JSON.stringify(body['non_field_errors'][0]), status: "error" });
      }
    }
    catch (err) {
      toast({
        title: "Network error",
        description: "Check network connection",
        status: "error",
        duration: 3000,
      });
    } 
  }

  // Function to delete items.
  async function deleteItem(id) {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`${ENDPOINT}/items/${id}/`, {
        method: "DELETE",
      });

      if (res.status === 204) {
        setItems(items.filter((item) => item.id !== id));
        toast({
          title: "Item deleted",
          status: "success",
          duration: 2000,
        });
      } else if (res.status === 404) {
        toast({
          title: "Item not found",
          status: "warning",
          duration: 2000,
        });
      } else {
        toast({
          title: "Error deleting item",
          status: "error",
          duration: 2000,
        });
      }
    } catch (err) {
      toast({
        title: "Network error",
        description: err.message,
        status: "error",
        duration: 3000,
      });
    }
  }


  /*
  Render the following items
  1. Page heading
  2. Item form - To add new items
  3. A container to list the current items
  */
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
        {items.map((item) => (
          <Card key={item.id} shadow="md" borderWidth="1px">
            <CardHeader fontWeight="bold">
              {item.name}{" "}
              <Text as="span" color="gray.500" fontSize="sm">
                ({item.group})
              </Text>
            </CardHeader>
            <CardBody pt={0}>
              <Button colorScheme="blue" size="sm" onClick={() => setSelected(item)}>
                View / Edit
              </Button>
              <Button colorScheme="red" size="sm" style={{margin: "0 5px"}} onClick={() => deleteItem(item.id)}>Delete</Button>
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
