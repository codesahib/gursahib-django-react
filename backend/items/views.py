from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action, api_view
from .models import Item
from .serializers import ItemSerializer

class ItemViewSet(viewsets.ModelViewSet):
    """
    Endpoints description:
    - GET /items/        → list all items
    - POST /items/       → create new item
    - GET /items/{id}/   → get single item by Id
    - PATCH /items/{id}/ → update item
    """
    queryset = Item.objects.all()
    serializer_class = ItemSerializer

@api_view(['GET'])
def group_list(request):
    """
    Return the list of available item groups.
    """
    groups = [g[0] for g in Item.GROUP_CHOICES]
    return Response(groups)
