"""Vistas (Views) de la API de sensores."""
# pylint: disable=no-member
# pylint: disable=too-many-ancestors

from rest_framework import viewsets
from .serializer import SensorSerializer
from .models import Sensor
# Create your views here.
class SensorView(viewsets.ModelViewSet):
    """CRUD de sensores vía API usando DRF."""
    serializer_class = SensorSerializer
    queryset = Sensor.objects.all()
