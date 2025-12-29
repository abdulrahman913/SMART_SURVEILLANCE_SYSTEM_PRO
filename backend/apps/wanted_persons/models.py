from django.db import models

class WantedPerson(models.Model):
    THREAT_LEVELS = [
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
    ]
    
    name = models.CharField(max_length=255)
    alias = models.CharField(max_length=255, blank=True)
    threat_level = models.CharField(max_length=10, choices=THREAT_LEVELS, default='low')
    last_seen_area = models.CharField(max_length=255, blank=True)
    status = models.CharField(max_length=50, default='In active search')
    photo = models.ImageField(upload_to='wanted_faces/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
