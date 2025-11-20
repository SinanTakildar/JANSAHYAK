# api/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter
# Make sure to import ALL the views you need
from .views import ComplaintViewSet, RegisterView, AnalyzeImageView, TestView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

router = DefaultRouter()
router.register(r'complaints', ComplaintViewSet, basename='complaint')

urlpatterns = [
    path('', include(router.urls)),
    path('register/', RegisterView.as_view(), name='auth_register'),
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Add the paths for your new views
    path('analyze-image/', AnalyzeImageView.as_view(), name='analyze_image'),
    path('test/', TestView.as_view(), name='test_view'),
]