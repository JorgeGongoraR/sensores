"""Rutas (URLs) de la app sensores."""

#from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SensorView

router = DefaultRouter()
router.register(r"sensor", SensorView, basename="sensor")

# La lista de URLs del router directamente
urlpatterns = router.urls
