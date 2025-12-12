"""Registro de modelos en el admin de Django."""

from django.contrib import admin
from .models import Sensor
# Register your models here.
admin.site.register(Sensor)
