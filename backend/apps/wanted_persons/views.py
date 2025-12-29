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
