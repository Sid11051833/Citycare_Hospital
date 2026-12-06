
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.utils import timezone

from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.authtoken.models import Token

from django.db.models import Sum, Count

from .models import Patient, Doctor, Appointment, Bill
from .serializers import (
    PatientSerializer,
    DoctorSerializer,
    AppointmentSerializer,
    BillSerializer
)


# 1. Patient Registration
class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        data = request.data

        if User.objects.filter(
            username=data.get('username')
        ).exists():
            return Response(
                {'error': 'Username already exists'},
                status=400
            )

        user = User.objects.create_user(
            username=data['username'],
            email=data['email'],
            password=data['password']
        )

        patient = Patient.objects.create(
            user=user,
            phone=data['phone'],
            age=data['age'],
            gender=data['gender'],
            address=data['address']
        )

        return Response({
            'message': 'Registration successful',
            'patient_id': patient.id
        }, status=201)


# 2. Patient Login
class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        user = authenticate(
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {'error': 'Invalid username or password'},
                status=400
            )

        token, created = Token.objects.get_or_create(
            user=user
        )

        return Response({
            'message': 'Login successful',
            'token': token.key,
            'username': user.username
        })


# 3. Patient List
class PatientListView(generics.ListAPIView):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer


# 4. Patient Profile
class PatientProfileView(APIView):
    def get(self, request):
        try:
            patient = Patient.objects.get(
                user=request.user
            )
            return Response(
                PatientSerializer(patient).data
            )
        except Patient.DoesNotExist:
            return Response(
                {'error': 'Patient not found'}, status=404
            )


# 5. Doctor List
class DoctorListView(generics.ListCreateAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer


# 6. Doctor Details / Update / Delete
class DoctorDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Doctor.objects.all()
    serializer_class = DoctorSerializer


# 7. Book Appointment
class AppointmentListView(generics.ListCreateAPIView):
    serializer_class = AppointmentSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            return Appointment.objects.all()

        return Appointment.objects.filter(
            patient__user=self.request.user
        )

    def perform_create(self, serializer):
        patient = Patient.objects.get(
            user=self.request.user
        )
        serializer.save(patient=patient)


# 8. Appointment Details
class AppointmentDetailView(
    generics.RetrieveUpdateDestroyAPIView
):
    serializer_class = AppointmentSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            return Appointment.objects.all()

        return Appointment.objects.filter(
            patient__user=self.request.user
        )


# 9. Billing List
class BillListView(generics.ListAPIView):
    serializer_class = BillSerializer

    def get_queryset(self):
        if self.request.user.is_staff:
            return Bill.objects.all()

        return Bill.objects.filter(
            patient__user=self.request.user
        )


# 10. Create Bill
class CreateBillView(generics.CreateAPIView):
    queryset = Bill.objects.all()
    serializer_class = BillSerializer


# 11. Dashboard Statistics
class DashboardView(APIView):

    def get(self, request):
        return Response({
            'total_patients': Patient.objects.count(),
            'total_doctors': Doctor.objects.count(),
            'total_appointments': Appointment.objects.count(),
            'pending_appointments': Appointment.objects.filter(
                status='Pending'
            ).count(),
            'completed_appointments': Appointment.objects.filter(
                status='Completed'
            ).count(),
            'total_revenue': Bill.objects.filter(
                payment_status='Paid'
            ).aggregate(
                total=Sum('amount')
            )['total'] or 0
        })


# 12. Hospital Reports
class ReportsView(APIView):

    def get(self, request):
        return Response({
            'patients': Patient.objects.count(),
            'doctors': Doctor.objects.count(),
            'appointments': Appointment.objects.count(),
            'bills': Bill.objects.count(),
            'revenue': Bill.objects.filter(
                payment_status='Paid'
            ).aggregate(
                total=Sum('amount')
            )['total'] or 0
        })
