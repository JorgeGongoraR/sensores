"""Modelos de la app sensores."""
from django.db import models

# Create your models here.
class Sensor(models.Model):
    """Representa un sensor y su última lectura."""
    nombre = models.CharField(max_length=50)
    tipo = models.CharField(max_length=50)
    valor_lectura = models.FloatField()
    fecha = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return str(self.nombre)
