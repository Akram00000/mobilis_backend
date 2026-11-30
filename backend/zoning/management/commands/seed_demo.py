from django.core.management.base import BaseCommand

from zoning.models import Wilaya
from zoning.seed import seed


class Command(BaseCommand):
    help = "Load the Algiers demo data (runs the zoning engine once). Use --reset to start over."

    def add_arguments(self, parser):
        parser.add_argument("--reset", action="store_true")
        parser.add_argument("--zones", type=int, default=12)

    def handle(self, *args, reset=False, zones=12, **kwargs):
        from django.contrib.auth import get_user_model
        if Wilaya.objects.exists():
            if not reset:
                self.stdout.write("Demo data already loaded (use --reset to reload).")
                return
            Wilaya.objects.all().delete()
            get_user_model().objects.all().delete()
        n = seed(zones)
        self.stdout.write(self.style.SUCCESS(f"Demo data loaded: {n} zones generated for Algiers."))
