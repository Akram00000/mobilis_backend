"""Territory model: wilayas and communes, points of sale (PDV), zones, sales agents (CVI) and their visits."""
import uuid

from django.conf import settings
from django.db import models

ADMIN, MANAGER, AGENT = "admin", "manager", "agent"
ROLES = [(ADMIN, "Administrator"), (MANAGER, "Wilaya manager"), (AGENT, "Sales agent (CVI)")]


class Wilaya(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=3, unique=True)
    name = models.CharField(max_length=80, unique=True)
    center_lat = models.FloatField(default=36.75)
    center_lon = models.FloatField(default=3.06)
    zoning_summary = models.JSONField(null=True, blank=True)  # metrics of the last zoning run

    def __str__(self):
        return self.name


class Commune(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    wilaya = models.ForeignKey(Wilaya, on_delete=models.CASCADE, related_name="communes")
    name = models.CharField(max_length=80)
    boundary = models.JSONField(null=True, blank=True)  # GeoJSON geometry

    class Meta:
        unique_together = ("wilaya", "name")

    def __str__(self):
        return self.name


class Profile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=10, choices=ROLES, default=AGENT)
    wilaya = models.ForeignKey(Wilaya, null=True, blank=True, on_delete=models.SET_NULL)
    manager = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL,
                                related_name="agents")
    phone = models.CharField(max_length=30, blank=True)
    status = models.CharField(max_length=20, default="active")
    last_seen = models.DateTimeField(null=True, blank=True)


class Zone(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    wilaya = models.ForeignKey(Wilaya, on_delete=models.CASCADE, related_name="zones")
    number = models.PositiveIntegerField()
    name = models.CharField(max_length=80)
    agent = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.SET_NULL,
                              related_name="zones")
    boundary = models.JSONField(null=True, blank=True)  # GeoJSON polygon from the zoning engine
    properties = models.JSONField(default=dict)  # workload, travel distance, communes, convexity...
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["number"]


class PointOfSale(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=120)
    latitude = models.FloatField()
    longitude = models.FloatField()
    commune = models.ForeignKey(Commune, null=True, blank=True, on_delete=models.SET_NULL, related_name="pdvs")
    wilaya = models.ForeignKey(Wilaya, on_delete=models.CASCADE, related_name="pdvs")
    zone = models.ForeignKey(Zone, null=True, blank=True, on_delete=models.SET_NULL, related_name="pdvs")
    status = models.SmallIntegerField(default=1)  # 1 active, 0 inactive
    store_type = models.CharField(max_length=40, blank=True)
    contact = models.CharField(max_length=60, blank=True)
    last_visit = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)


class Visit(models.Model):
    PLANNED, DONE, CANCELLED = "planned", "done", "cancelled"
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    agent = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="visits")
    pdv = models.ForeignKey(PointOfSale, on_delete=models.CASCADE, related_name="visits")
    day = models.DateField()
    order = models.PositiveSmallIntegerField(default=0)
    deadline = models.DateField()
    status = models.CharField(max_length=10, default=PLANNED)
    validated = models.BooleanField(default=False)  # False while the plan is a draft
    visit_time = models.DateTimeField(null=True, blank=True)
    duration = models.PositiveIntegerField(null=True, blank=True)  # minutes

    class Meta:
        ordering = ["day", "order"]


class Coordinates(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="positions")
    latitude = models.FloatField()
    longitude = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)
