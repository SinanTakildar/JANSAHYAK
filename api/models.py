# api/models.py

from django.db import models
from django.contrib.auth.models import AbstractUser

# Extending the User model to include roles
class User(AbstractUser):
    class Role(models.TextChoices):
        CITIZEN = "CITIZEN", "Citizen"
        MUNICIPAL = "MUNICIPAL", "Municipal"
        ADMIN = "ADMIN", "Admin"

    role = models.CharField(max_length=50, choices=Role.choices, default=Role.CITIZEN)
    gamification_points = models.IntegerField(default=0)

# The main model for storing complaints
class Complaint(models.Model):
    class StatusChoices(models.TextChoices):
        PENDING = "PENDING", "Pending"
        IN_PROGRESS = "IN_PROGRESS", "In Progress"
        RESOLVED = "RESOLVED", "Resolved"
    class PriorityChoices(models.TextChoices): 
        LOW = "LOW", "Low"
        MEDIUM = "MEDIUM", "Medium"
        HIGH = "HIGH", "High"
    
    class CategoryChoices(models.TextChoices):
        POTHOLE = "POTHOLE", "Pothole"
        GARBAGE = "GARBAGE", "Garbage"
        STREETLIGHT = "STREETLIGHT", "Streetlight"
        OTHER = "OTHER", "Other"

    # Relations
    reporter = models.ForeignKey(User, on_delete=models.CASCADE, related_name="complaints")
    
    # Details
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='complaint_images/')
    
    # Location
    latitude = models.DecimalField(max_digits=18, decimal_places=15)
    longitude = models.DecimalField(max_digits=18, decimal_places=15)
    
    # Tracking
    status = models.CharField(max_length=20, choices=StatusChoices.choices, default=StatusChoices.PENDING)
    category = models.CharField(max_length=20, choices=CategoryChoices.choices, default=CategoryChoices.OTHER)
    
    # Timestamps
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    priority = models.CharField(max_length=10, choices=PriorityChoices.choices, default=PriorityChoices.LOW)
    repeat_count = models.IntegerField(default=1)
    embedding = models.JSONField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.title} reported by {self.reporter.username}"