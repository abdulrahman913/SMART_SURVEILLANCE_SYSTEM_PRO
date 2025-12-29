from rest_framework import serializers
from .models import Camera

class CameraSerializer(serializers.ModelSerializer):
    alert_count = serializers.IntegerField(source='alerts.count', read_only=True)

    class Meta:
        model = Camera
        fields = ['id', 'name', 'stream_url', 'location', 'status', 'is_active', 'created_at', 'alert_count']
        read_only_fields = ('created_at',)
