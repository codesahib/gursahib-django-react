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

  return (
    <Box maxW="700px" mx="auto" mt={10} p={5}>
      <Heading mb={6} textAlign="center">
        Item Manager
      </Heading>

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
    </Box>
  );
}
