from django.urls import path

from . import views

# Original endpoint names are kept so existing clients keep working.
urlpatterns = [
    path("health/", views.health),
    path("login/", views.login),
    path("token/refresh/", views.refresh),
    path("signup/", views.signup),
    path("me/", views.me),
    path("get_users/", views.users),
    path("GetUsers", views.users),
    path("GetUsers/", views.users),
    path("GetWilayas/", views.wilayas),
    path("GetCommunes/", views.communes),
    path("GetPdv", views.get_pdv),
    path("GetPdv/", views.get_pdv),
    path("AddPdv/", views.add_pdv),
    path("UpdateStatusPdv/", views.update_status_pdv),
    path("DeletePdv/", views.delete_pdv),
    path("VisitPdv/", views.visit_pdv),
    path("GetGeojson/", views.get_geojson),
    path("GenerateZones/", views.generate_zones),
    path("zones/", views.zones),
    path("zones/<uuid:zone_id>/", views.zone_detail),
    path("assign_zone_manager/", views.assign_zone),
    path("MakePlanning/", views.make_planning),
    path("ValidatePlanning/", views.validate_planning),
    path("visits/<int:user_id>/", views.agent_visits),
    path("dashboardstats/", views.dashboard_stats),
    path("GetCoordinates/", views.coordinates),
    path("UpdateCoordinates/", views.update_coordinates),
]
