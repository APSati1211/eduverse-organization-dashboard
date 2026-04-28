from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import BasePermission
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model

from .models import Department, User

User = get_user_model()


class IsServiceAuth(BasePermission):
    """
    Allows access only to other microservices
    verifying the X-Service-Auth header.
    """
    def has_permission(self, request, view):
        secret = request.headers.get('X-Service-Auth')
        return secret == 'superadmin-secret'


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_provision_tenant(request):
    """
    Receives provisioning payload from Super Admin.
    Creates a default Department and an admin user.
    """
    data = request.data
    org_id = data.get('org_id')
    org_name = data.get('org_name')
    domains = data.get('domains', '')
    plan_limits = data.get('plan_limits', {})

    # Create a default Department for this organization
    dept, created = Department.objects.get_or_create(
        code=f"ORG-{org_id}",
        defaults={
            'name': org_name,
            'annual_budget': 0,
            'storage_quota': plan_limits.get('storage_gb', 100),
            'compute_quota': plan_limits.get('max_courses', 1000),
        }
    )

    # Create an admin user for this tenant
    email = f"admin@{org_name.lower().replace(' ', '')}.com"
    username = email

    if not User.objects.filter(username=username).exists():
        user = User.objects.create(
            username=username,
            email=email,
            first_name=org_name,
            last_name='Admin',
            role='ADMIN',
            department=dept,
            is_active=True
        )
        user.set_password('defaultpassword123')
        user.save()

    return Response({
        "status": "success",
        "message": f"Tenant {org_name} provisioned.",
        "department_id": dept.id
    }, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([IsServiceAuth])
def internal_tenant_status(request):
    """
    Suspend or activate all users in a tenant.
    """
    data = request.data
    org_id = data.get('org_id')
    action = data.get('action')  # 'suspend' or 'activate'

    dept_code = f"ORG-{org_id}"
    try:
        dept = Department.objects.get(code=dept_code)
    except Department.DoesNotExist:
        return Response({"error": "Tenant not found"}, status=status.HTTP_404_NOT_FOUND)

    users = User.objects.filter(department=dept)
    is_active = (action == 'activate')
    users.update(is_active=is_active)

    return Response({
        "status": "success",
        "message": f"Tenant {dept_code} users {'activated' if is_active else 'suspended'}.",
        "affected_users": users.count()
    })

