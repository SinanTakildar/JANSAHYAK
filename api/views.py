# api/views.py

import os
from openai import OpenAI
import base64
import numpy as np
from rest_framework import viewsets, permissions, status, generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import User, Complaint
from .serializers import ComplaintSerializer, RegisterSerializer
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from django.db.models import Case, When # Add this import

# Helper function for similarity calculation
def cosine_similarity(v1, v2):
    v1 = np.array(v1)
    v2 = np.array(v2)
    return np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))

class ComplaintViewSet(viewsets.ModelViewSet):
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        """
        Define custom ordering for the priority field.
        """
        # Define the desired order for priorities
        priority_order = Case(
            When(priority='HIGH', then=0),
            When(priority='MEDIUM', then=1),
            When(priority='LOW', then=2),
            default=3
        )
        # Order by our custom priority, then by the highest repeat count, then by newest
        return Complaint.objects.all().order_by(priority_order, '-repeat_count', '-created_at')

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            print("--- VALIDATION FAILED ---")
            print(serializer.errors)
            print("-------------------------")
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        description = serializer.validated_data.get('description')
        try:
            client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
            response = client.embeddings.create(input=description, model="text-embedding-3-small")
            new_embedding = response.data[0].embedding
            existing_complaints = Complaint.objects.filter(status=Complaint.StatusChoices.PENDING)
            
            for complaint in existing_complaints:
                if complaint.embedding:
                    similarity = cosine_similarity(new_embedding, complaint.embedding)
                    if similarity > 0.9:
                        complaint.repeat_count += 1
                        if complaint.repeat_count > 5:
                            complaint.priority = Complaint.PriorityChoices.HIGH
                        elif complaint.repeat_count > 2:
                            complaint.priority = Complaint.PriorityChoices.MEDIUM
                        complaint.save()
                        return Response(
                            {"message": "This issue has already been reported. We've increased its priority.", "complaint_id": complaint.id},
                            status=status.HTTP_200_OK
                        )
            self.perform_create(serializer, embedding=new_embedding)
            headers = self.get_success_headers(serializer.data)
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)
        except Exception as e:
            print(f"AI embedding failed: {e}")
            self.perform_create(serializer)
            headers = self.get_success_headers(serializer.data)
            return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

    def perform_create(self, serializer, embedding=None):
        serializer.save(reporter=self.request.user, embedding=embedding)

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

@method_decorator(csrf_exempt, name='dispatch')
class AnalyzeImageView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request, *args, **kwargs):
        image_file = request.data.get('image')
        if not image_file:
            return Response({"error": "No image provided"}, status=status.HTTP_400_BAD_REQUEST)
        try:
            client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
            base64_image = base64.b64encode(image_file.read()).decode('utf-8')
            prompt_text = "Analyze this image of a civic issue. What is the main problem shown? Choose one category from the following: Pothole, Garbage, Streetlight, Water Leakage, Other."
            response = client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {
                        "role": "user",
                        "content": [
                            {"type": "text", "text": prompt_text},
                            {
                                "type": "image_url",
                                "image_url": { "url": f"data:image/jpeg;base64,{base64_image}" }
                            }
                        ]
                    }
                ],
                max_tokens=30,
            )
            category = response.choices[0].message.content.strip()
            return Response({"category": category}, status=status.HTTP_200_OK)
        except Exception as e:
            print(f"--- OPENAI API ERROR ---: {e}") 
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@method_decorator(csrf_exempt, name='dispatch')
class TestView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request, *args, **kwargs):
        return Response({"message": "Hello, World!"}, status=status.HTTP_200_OK)