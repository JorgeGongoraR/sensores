"""Serializers para la API de sensores."""

from rest_framework import serializers
from .models import Sensor

class SensorSerializer(serializers.ModelSerializer):
    """Serializa y valida instancias del modelo Sensor."""
    class Meta:
        """Serializa y valida instancias de la clase Meta."""
        model = Sensor
        fields = '__all__'
