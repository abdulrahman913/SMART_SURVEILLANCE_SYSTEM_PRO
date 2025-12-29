from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import WantedPersonViewSet

router = DefaultRouter()
router.register(r'wanted', WantedPersonViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
