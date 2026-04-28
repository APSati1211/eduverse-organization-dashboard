from django.db import models
from django.contrib.auth.models import AbstractUser

class Department(models.Model):
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=10, unique=True)
    head_name = models.CharField(max_length=100, blank=True, null=True)
    head_email = models.EmailField(blank=True, null=True)
    annual_budget = models.DecimalField(max_digits=15, decimal_places=2, default=0)
    storage_quota = models.IntegerField(default=100) # In GB
    compute_quota = models.IntegerField(default=1000) # In Hours
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.name

class User(AbstractUser):
    ROLE_CHOICES = (
        ('ADMIN', 'Super Admin'),
        ('DEPT_HEAD', 'Department Head'),
        ('FACULTY', 'Faculty'),
        ('STUDENT', 'Student'),
    )
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='STUDENT')
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True)

class Course(models.Model):
    STATUS_CHOICES = (('PUBLISHED', 'Published'), ('UNDER_REVIEW', 'Under Review'))
    title = models.CharField(max_length=200)
    department = models.ForeignKey(Department, on_delete=models.CASCADE)
    faculty = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={'role': 'FACULTY'})
    credits = models.IntegerField(default=3)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='UNDER_REVIEW')
    ai_score = models.IntegerField(default=0)
    ai_feedback = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

class Quest(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    xp_reward = models.IntegerField(default=100)
    category = models.CharField(max_length=50) # Academic, Engagement, etc.
    active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

class AIRule(models.Model):
    CATEGORY_CHOICES = [('Academic', 'Academic'), ('Behavioral', 'Behavioral'), ('Financial', 'Financial'), ('System', 'System')]
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='Academic')
    metric = models.CharField(max_length=100) # e.g., Course_Failure_Rate
    operator = models.CharField(max_length=10) # >, <, ==
    value = models.CharField(max_length=50)
    action_type = models.CharField(max_length=100, default="Notify Role")
    action_target = models.CharField(max_length=100, default="Dept_Head")
    status = models.CharField(max_length=20, default='Active')
    trigger_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

class ComplianceAlert(models.Model):
    SEVERITY_CHOICES = [('Low', 'Low'), ('Medium', 'Medium'), ('High', 'High'), ('Critical', 'Critical')]
    title = models.CharField(max_length=200)
    description = models.TextField()
    department = models.CharField(max_length=100)
    severity = models.CharField(max_length=20, choices=SEVERITY_CHOICES)
    status = models.CharField(max_length=20, default='Open') # Open or Resolved
    created_at = models.DateTimeField(auto_now_add=True)

class Web3Token(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    rarity = models.CharField(max_length=50)
    supply = models.CharField(max_length=50, default="Unlimited")
    token_type = models.CharField(max_length=50) # SBT or Transferable NFT
    total_minted = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)