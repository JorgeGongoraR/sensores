from rest_framework import viewsets
from .serializer import SensorSerializer
from .models import Sensor
# Create your views here.
class SensorView(viewsets.ModelViewSet):
    serializer_class = SensorSerializer
    queryset = Sensor.objects.all()