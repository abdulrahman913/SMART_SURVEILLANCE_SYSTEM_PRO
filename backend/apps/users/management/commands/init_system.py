from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from apps.cameras.models import Camera
from apps.wanted_persons.models import WantedPerson

class Command(BaseCommand):
    help = 'Initialize system with default admin, cameras, and targets'

    def handle(self, *args, **options):
        User = get_user_model()
        if not User.objects.filter(username='admin').exists():
            User.objects.create_superuser('admin', 'admin@surveillance.pro', 'admin123')
            self.stdout.write(self.style.SUCCESS('Successfully created admin user'))

        if Camera.objects.count() == 0:
            Camera.objects.create(name='Entrance 01', location='Main Gate', stream_url='rtsp://mock/1', status='online')
            Camera.objects.create(name='Back Alley', location='Service Entrance', stream_url='rtsp://mock/2', status='online')
            Camera.objects.create(name='Parking Lot', location='Section B', stream_url='rtsp://mock/3', status='offline')
            self.stdout.write(self.style.SUCCESS('Successfully created default cameras'))

        if WantedPerson.objects.count() == 0:
            WantedPerson.objects.create(name='John Doe', alias='Shadow', threat_level='high', last_seen_area='Zone A', status='Tracked')
            WantedPerson.objects.create(name='Jane Smith', alias='Red', threat_level='medium', last_seen_area='Unknown', status='Searching')
            self.stdout.write(self.style.SUCCESS('Successfully created default targets'))

        from apps.alerts.models import Alert
        if Alert.objects.count() == 0:
            cam1 = Camera.objects.first()
            if cam1:
                Alert.objects.create(camera=cam1, type='Motion', severity='low', details='Tree movement')
                Alert.objects.create(camera=cam1, type='Person', severity='high', details='Unauthorized person at gate')
            self.stdout.write(self.style.SUCCESS('Successfully created default alerts'))
