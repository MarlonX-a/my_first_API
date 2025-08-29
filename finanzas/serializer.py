from rest_framework import serializers
from .models import categoria, transaccion
from django.contrib.auth.models import User
 
class categoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = categoria
        fields = '__all__'

class transaccionSerializer(serializers.ModelSerializer):
    class Meta:
        model = transaccion
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']

