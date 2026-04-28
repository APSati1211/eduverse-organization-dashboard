"""
URL configuration for eduverse_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from core.views import (
    DepartmentViewSet, CourseViewSet, AIRuleViewSet, 
    QuestViewSet, ComplianceAlertViewSet, Web3TokenViewSet,
    dashboard_analytics, send_login_otp, verify_login_otp
)
from core.internal_views import internal_provision_tenant, internal_tenant_status

router = DefaultRouter()
router.register(r'departments', DepartmentViewSet)
router.register(r'courses', CourseViewSet)
router.register(r'ai-rules', AIRuleViewSet)
router.register(r'quests', QuestViewSet)
router.register(r'alerts', ComplianceAlertViewSet)
router.register(r'web3-tokens', Web3TokenViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    
    # Auth Endpoints (Email & OTP)
    path('api/auth/login/send-otp/', send_login_otp, name='send_login_otp'),
    path('api/auth/login/verify-otp/', verify_login_otp, name='verify_login_otp'),
    
    # Standard ViewSet APIs
    path('api/', include(router.urls)),
    
    # Custom Endpoints
    path('api/analytics/dashboard/', dashboard_analytics, name='dashboard_analytics'),

    # Internal Microservice Endpoints
    path('api/internal/provision-tenant/', internal_provision_tenant, name='internal-provision-tenant'),
    path('api/internal/tenant-status/', internal_tenant_status, name='internal-tenant-status'),
]
