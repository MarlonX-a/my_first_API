from django.db import models
from django.contrib.auth.models import User

# Create your models here.
class categoria(models.Model):
    nombre = models.CharField(max_length=100)
    color = models.CharField(max_length=20)
    usuario = models.ForeignKey(User, on_delete=models.CASCADE, related_name='categorias')

    def __str__(self):
        return self.nombre
    
class transaccion(models.Model):
    TIPO_CHOICES = [
        ('ingreso', 'Ingreso'),
        ('gasto', 'Gasto'),
    ]

    monto = models.DecimalField(max_digits=10, decimal_places=2)
    tipo = models.CharField(max_length=10, choices=TIPO_CHOICES)
    descripcion = models.TextField()
    fecha = models.DateField()
    usuario = models.ForeignKey(User, on_delete=models.CASCADE, related_name='transacciones')
    categoria = models.ForeignKey(categoria, on_delete=models.SET_NULL, null=True, related_name='transacciones')

    def __str__(self):
        return f"{self.tipo} - {self.monto}"