import random
from django.conf import settings
from django.core.cache import cache
from django.core.mail import send_mail
from django.contrib.auth import authenticate
from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .models import User, Department, Course, AIRule, Quest, ComplianceAlert, Web3Token
from .serializers import (
    DepartmentSerializer, CourseSerializer, AIRuleSerializer, 
    QuestSerializer, ComplianceAlertSerializer, Web3TokenSerializer
)
from .services import ServiceBroker

# ==========================================
# EMAIL & OTP LOGIN ENDPOINTS
# ==========================================

@api_view(['POST'])
@permission_classes([AllowAny])
def send_login_otp(request):
    """Verifies credentials and sends OTP via SMTP."""
    email = request.data.get('email')
    password = request.data.get('password')
    
    user_obj = User.objects.filter(email=email).first()
    if not user_obj:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        
    user = authenticate(username=user_obj.username, password=password)
    
    if user is not None:
        otp = str(random.randint(100000, 999999))
        cache.set(f"login_otp_{user.id}", otp, timeout=300) 
        
        # --- Print to terminal if admin@org.com ---
        if email == 'admin@org.com':
            print(f"\n{'='*40}")
            print(f" DEV MODE: OTP FOR {email} IS: {otp}")
            print(f"{'='*40}\n")
        
        # --- Send SMTP Email ---
        try:
            send_mail(
                subject='Your EduVerse Admin Dashboard OTP',
                message=f'Hello,\n\nYour 6-digit login code is: {otp}\n\nThis code will expire in 5 minutes.',
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[email],
                fail_silently=False,
            )
        except Exception as e:
            print(f"SMTP Error: {e}")
            if email != 'admin@org.com':
                return Response({'error': 'Failed to send email. Check SMTP settings.'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
        return Response({'message': 'OTP sent to your email.'}, status=status.HTTP_200_OK)
    else:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
@permission_classes([AllowAny])
def verify_login_otp(request):
    email = request.data.get('email')
    otp_entered = request.data.get('otp')
    user = User.objects.filter(email=email).first()
    
    if not user:
        return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
        
    cached_otp = cache.get(f"login_otp_{user.id}")
    
    if cached_otp and str(cached_otp) == str(otp_entered):
        cache.delete(f"login_otp_{user.id}")
        refresh = RefreshToken.for_user(user)
        user_data = {
            'id': user.id, 'username': user.username, 'email': user.email,
            'role': user.role, 'first_name': user.first_name, 'last_name': user.last_name,
            'department_name': user.department.name if user.department else 'Global Organization'
        }
        return Response({
            'status': 'success', 'access': str(refresh.access_token), 
            'refresh': str(refresh), 'user': user_data
        }, status=status.HTTP_200_OK)
    else:
        return Response({'error': 'Invalid or expired OTP'}, status=status.HTTP_401_UNAUTHORIZED)


# ==========================================
# STANDARD VIEWSETS & CUSTOM ENDPOINTS
# ==========================================

import secrets

class DepartmentViewSet(viewsets.ModelViewSet):
    queryset = Department.objects.all()
    serializer_class = DepartmentSerializer

    def perform_create(self, serializer):
        instance = serializer.save()
        head_name = instance.head_name
        head_email = instance.head_email

        # If department head credentials are provided, auto-provision the account
        if head_email:
            password = secrets.token_urlsafe(12)

            # Create user in Department Head microservice
            created = ServiceBroker.create_dept_head_user(
                email=head_email,
                name=head_name or instance.name,
                password=password,
                dept_code=instance.code,
                dept_name=instance.name
            )
            if not created:
                print(f"WARNING: Failed to create department head user for {head_email}")

            # Send welcome email with credentials
            dashboard_url = "http://localhost:3003"
            subject = f"Welcome to EduVerse — Department Head Dashboard for {instance.name}"
            message = (
                f"Hello {head_name or 'Department Head'},\n\n"
                f"You have been assigned as the Department Head for {instance.name}.\n\n"
                f"Access your dashboard here: {dashboard_url}\n\n"
                f"Login Credentials:\n"
                f"Email: {head_email}\n"
                f"Password: {password}\n\n"
                f"Please log in and change your password after your first login.\n\n"
                f"Best regards,\n"
                f"EduVerse Organization Admin"
            )
            try:
                send_mail(
                    subject=subject,
                    message=message,
                    from_email=settings.DEFAULT_FROM_EMAIL,
                    recipient_list=[head_email],
                    fail_silently=False,
                )
                print(f"[EMAIL SENT] Department head credentials sent to {head_email}")
            except Exception as e:
                print(f"[EMAIL FAILED] Could not send email to {head_email}: {e}")
                print(f"[DEV MODE] Department Head Credentials for {head_email}:")
                print(f"  Password: {password}")
                print(f"  Dashboard: {dashboard_url}")

        # Notify Department Head dashboard
        synced = ServiceBroker.sync_department_to_dept_head(
            dept_name=instance.name,
            dept_code=instance.code,
            faculty_count=User.objects.filter(department=instance, role='FACULTY').count()
        )
        if not synced:
            print(f"WARNING: Failed to sync department {instance.name} to Department Head")

    @action(detail=True, methods=['post'])
    def allocate_budget(self, request, pk=None):
        dept = self.get_object()
        return Response({'status': 'budget updated'})

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def perform_create(self, serializer):
        instance = serializer.save()
        # Notify Department Head dashboard of new course approval
        notified = ServiceBroker.notify_course_approval_to_dept_head(
            course_title=instance.title,
            author_name=instance.faculty.get_full_name() if instance.faculty else "Unknown",
            dept_code=instance.department.code if instance.department else "GLOBAL"
        )
        if not notified:
            print(f"WARNING: Failed to notify Department Head about course {instance.title}")

class AIRuleViewSet(viewsets.ModelViewSet):
    queryset = AIRule.objects.all()
    
    @action(detail=False, methods=['get'])
    def insights(self):
        return Response([
            {"id": 1, "title": "Predictive Drop-off", "desc": "Students missing quiz #2 have 80% failure chance.", "suggestion": "Auto-schedule remedial", "confidence": "94%"},
            {"id": 2, "title": "Engagement Plateau", "desc": "Avg watch time decreased 15%.", "suggestion": "Deploy Gamification", "confidence": "88%"}
        ])

class QuestViewSet(viewsets.ModelViewSet):
    queryset = Quest.objects.all()
    serializer_class = QuestSerializer

class ComplianceAlertViewSet(viewsets.ModelViewSet):
    queryset = ComplianceAlert.objects.all()
    serializer_class = ComplianceAlertSerializer

class Web3TokenViewSet(viewsets.ModelViewSet):
    queryset = Web3Token.objects.all()
    serializer_class = Web3TokenSerializer

@api_view(['GET'])
def dashboard_analytics(request):
    data = {
        "kpis": {
            "total_students": 12450,
            "active_faculty": 120,
            "credentials_issued": 850,
            "at_risk": 45
        },
        "placements": [
            {"stage": "Enrolled", "count": 850},
            {"stage": "Verified", "count": 120},
            {"stage": "Hired", "count": 45}
        ]
    }
    return Response(data)