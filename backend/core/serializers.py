from rest_framework import serializers
from .models import User, Department, Course, AIRule, Quest, ComplianceAlert, Web3Token

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'role', 'department']

class DepartmentSerializer(serializers.ModelSerializer):
    student_count = serializers.SerializerMethodField()
    faculty_count = serializers.SerializerMethodField()

    class Meta:
        model = Department
        fields = '__all__'

    def get_student_count(self, obj):
        return User.objects.filter(department=obj, role='STUDENT').count()

    def get_faculty_count(self, obj):
        return User.objects.filter(department=obj, role='FACULTY').count()

class CourseSerializer(serializers.ModelSerializer):
    faculty_name = serializers.CharField(source='faculty.get_full_name', read_only=True)
    
    class Meta:
        model = Course
        fields = '__all__'

class AIRuleSerializer(serializers.ModelSerializer):
    class Meta:
        model = AIRule
        fields = '__all__'

class QuestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Quest
        fields = '__all__'

class ComplianceAlertSerializer(serializers.ModelSerializer):
    class Meta:
        model = ComplianceAlert
        fields = '__all__'

class Web3TokenSerializer(serializers.ModelSerializer):
    class Meta:
        model = Web3Token
        fields = '__all__'