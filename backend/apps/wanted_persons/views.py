from rest_framework import serializers, viewsets, permissions
from .models import WantedPerson

class WantedPersonSerializer(serializers.ModelSerializer):
    class Meta:
        model = WantedPerson
        fields = '__all__'

class WantedPersonViewSet(viewsets.ModelViewSet):
    queryset = WantedPerson.objects.all()
    serializer_class = WantedPersonSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        queryset = WantedPerson.objects.all()
        threat_level = self.request.query_params.get('threat_level')
        if threat_level:
            queryset = queryset.filter(threat_level=threat_level)
        return queryset
