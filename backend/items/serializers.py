from rest_framework import serializers
from .models import Item

class ItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = Item
        fields = ['id', 'name', 'group', 'created_at', 'updated_at']

    def validate(self, data):
        name = data.get('name', getattr(self.instance, 'name', None) if self.instance else None)
        group = data.get('group', getattr(self.instance, 'group', None) if self.instance else None)

        if name is None or group is None:
            return data

        qs = Item.objects.filter(name=name, group=group)
        if self.instance:
            qs = qs.exclude(pk=self.instance.pk)
        if qs.exists():
            raise serializers.ValidationError({'name': 'An item with this name already exists in this group.'})
        return data
