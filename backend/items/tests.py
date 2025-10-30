from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from .models import Item
from django.db import IntegrityError, transaction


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
