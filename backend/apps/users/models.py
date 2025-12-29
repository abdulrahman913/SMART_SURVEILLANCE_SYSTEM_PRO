from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    fcm_token = models.CharField(max_length=255, blank=True, null=True)
    role = models.CharField(max_length=50, default='Operator')

    def __str__(self):
        return self.username
