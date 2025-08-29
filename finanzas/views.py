from rest_framework import viewsets
from rest_framework import status
from rest_framework.response import Response
from . import serializer
from . import models
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework.views import APIView

# Create your views here.
class categoriaView(viewsets.ModelViewSet):
    serializer_class = serializer.categoriaSerializer
    queryset = models.categoria.objects.all()

class transaccionView(viewsets.ModelViewSet):
    serializer_class = serializer.transaccionSerializer
    queryset = models.transaccion.objects.all()

class userView(viewsets.ModelViewSet):
    serializer_class = serializer.UserSerializer
    queryset = User.objects.all()

    def create(self, request, *args, **kwargs):
        username = request.data.get('username')
        password = request.data.get('password')
        if not username or not password:
            return Response({'error': 'Username and password required'}, status=status.HTTP_400_BAD_REQUEST)
        user = User.objects.create_user(username=username, password=password)
        serializer = self.get_serializer(user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(username=username, password=password)
        if user is not None:
            return Response({'message': 'Login exitoso'}, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Usuario o contraseña incorrectos'}, status=status.HTTP_401_UNAUTHORIZED)


