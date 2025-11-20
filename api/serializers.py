# api/serializers.py

from rest_framework import serializers
from .models import User, Complaint

class ComplaintSerializer(serializers.ModelSerializer):
    reporter = serializers.ReadOnlyField(source='reporter.username')

    class Meta:
        model = Complaint
        fields = [
            'id', 
            'reporter', 
            'title', 
            'description', 
            'image', 
            'latitude', 
            'longitude', 
            'status', 
            'category',
            'priority', 
            'repeat_count', 
            'embedding', 
            'created_at', 
            'updated_at'
        ]
        
        read_only_fields = [
            'status', 
            'priority', 
            'repeat_count', 
            'embedding', 
            'created_at', 
            'updated_at'
            ]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})
    password2 = serializers.CharField(write_only=True, required=True, label="Confirm password", style={'input_type': 'password'})

    class Meta:
        model = User
        fields = ('username', 'email', 'password', 'password2')

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Password fields didn't match."})
        return attrs

    def create(self, validated_data):
        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data['email']
        )
        user.set_password(validated_data['password'])
        user.save()
        return user