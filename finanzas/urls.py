from django.urls import path, include
#from rest_framework.documentation import include_docs_urls
from rest_framework import routers
from . import views

routers = routers.DefaultRouter()
routers.register(r'categoria', views.categoriaView, 'categoria-list' )
routers.register(r'transaccion', views.transaccionView, 'transaccion-list' )
routers.register(r'User', views.userView, 'user-list' )

urlpatterns = [
    path('api/v1/', include(routers.urls)),
    path('api/v1/login/', views.LoginView.as_view(), name='login'),
    #path('docs/', include_docs_urls(title='API Finanzas')),
]