from django.test import TestCase
from rest_framework.test import APIClient, APITestCase
from rest_framework import status
from .models import Item
from django.db import IntegrityError, transaction
from django.urls import reverse


class ItemModelTest(TestCase):
    def test_unique_within_group(self):
        item1 = Item.objects.create(name="Rock", group=Item.PRIMARY)

        # Test if duplicates can be inserted in the same group
        with self.assertRaises(IntegrityError):
            with transaction.atomic():
                Item.objects.create(name="Rock", group=Item.PRIMARY)

        # Creating item with the same name in a different group should succeed
        item2 = Item.objects.create(name="Rock", group=Item.SECONDARY)
        self.assertEqual(item2.name, "Rock")
        self.assertEqual(item2.group, Item.SECONDARY)

class ItemAPITest(TestCase):
    '''
    Basic tests for API endpoints
    '''
    def setUp(self):
        self.client = APIClient()
        self.item_data = {"name": "Pebble", "group": "Primary"}

    def test_create_item(self):
        response = self.client.post("/api/items/", self.item_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Item.objects.count(), 1)
        self.assertEqual(Item.objects.first().name, "Pebble")

    def test_list_items(self):
        Item.objects.create(name="Rock", group="Primary")
        response = self.client.get("/api/items/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.json()), 1)

    def test_update_item(self):
        item = Item.objects.create(name="Rock", group="Primary")
        response = self.client.patch(f"/api/items/{item.id}/", {"name": "Stone"}, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        item.refresh_from_db()
        self.assertEqual(item.name, "Stone")

    def test_get_item_404(self):
        response = self.client.get("/api/items/999/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)

class GroupAPITest(APITestCase):
    def test_fetch_groups(self):
        """
        Test that the /groups/ endpoint returns the correct list of groups.
        """
        url = reverse('group-list')  # points to path('groups/', group_list)
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Should match the Item.GROUP_CHOICES values
        expected_groups = [g[0] for g in Item.GROUP_CHOICES]
        self.assertEqual(response.json(), expected_groups)
