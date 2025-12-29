from rest_framework import viewsets, permissions
from .models import Alert
from .serializers import AlertSerializer
from .notifications import notify_alert

class AlertViewSet(viewsets.ModelViewSet):
    queryset = Alert.objects.all()
    serializer_class = AlertSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def perform_create(self, serializer):
        alert = serializer.save()
        notify_alert(alert)

    def get_queryset(self):
        queryset = Alert.objects.all()
        severity = self.request.query_params.get('severity', None)
        if severity:
            queryset = queryset.filter(severity=severity)
        return queryset
