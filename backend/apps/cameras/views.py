from rest_framework import viewsets, permissions
from .models import Camera
from .serializers import CameraSerializer

from rest_framework.decorators import action
from rest_framework.response import Response

class CameraViewSet(viewsets.ModelViewSet):
    queryset = Camera.objects.all()
    serializer_class = CameraSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = Camera.objects.all()
        status = self.request.query_params.get('status')
        if status:
            queryset = queryset.filter(status=status)
        return queryset

    @action(detail=False, methods=['post'])
    def set_all_offline(self, request):
        Camera.objects.all().update(status='offline')
        return Response({'status': 'All cameras set to offline'})
