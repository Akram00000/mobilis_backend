from django.conf import settings
from django.http import FileResponse, HttpResponse, JsonResponse
from django.urls import include, path, re_path


def spa(request, path=""):
    index = settings.FRONTEND_DIST / "index.html"
    if not index.exists():
        return HttpResponse("Frontend not built: run `npm install && npm run build` in frontend/ (or `npm run dev`).")
    return FileResponse(open(index, "rb"), content_type="text/html")


def api_not_found(request, path=""):
    return JsonResponse({"error": "Not found"}, status=404)


urlpatterns = [
    path("api/", include("zoning.urls")),
    re_path(r"^api/.*$", api_not_found),
    re_path(r"^(?P<path>.*)$", spa),  # React router handles every other path
]
