from django.db import models
from apps.cameras.models import Camera

class Alert(models.Model):
    SEVERITY_CHOICES = [
        ('high', 'High'),
        ('medium', 'Medium'),
        ('low', 'Low'),
        ('info', 'Info'),
    ]

    camera = models.ForeignKey(Camera, on_delete=models.CASCADE, related_name='alerts')
    type = models.CharField(max_length=100) # e.g. "Person Detected"
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES, default='info')
    details = models.TextField(blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    image_path = models.CharField(max_length=255, blank=True, null=True) # Path to saved frame

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):
        return f"{self.type} - {self.camera.name} ({self.timestamp})"
