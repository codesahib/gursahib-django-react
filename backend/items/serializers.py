from rest_framework import serializers
from .models import Item

class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = ['id', 'name', 'group', 'created_at', 'updated_at']

    def validate(self, data):
        # Get the 'name' and 'group' values, handle both create and update cases
        name = data.get('name', getattr(self.instance, 'name', None) if self.instance else None)
        group = data.get('group', getattr(self.instance, 'group', None) if self.instance else None)

        # Skip validation if either field isn't set yet
        if name is None or group is None:
            return data

        # Check for duplicate items in the same group
        qs = Item.objects.filter(name=name, group=group)

        # Exclude the current instance during updates to avoid false positives
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)

        # Raise a friendly validation error if a duplicate exists
        if qs.exists():
            raise serializers.ValidationError({
                'name': 'An item with this name already exists in this group.'
            })

        return data
