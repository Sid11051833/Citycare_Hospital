
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Patient, Doctor, Appointment, Bill


class PatientSerializer(serializers.ModelSerializer):
    username = serializers.CharField(
        source='user.username', read_only=True
    )
    email = serializers.EmailField(
        source='user.email', read_only=True
    )

    class Meta:
        model = Patient
        fields = '__all__'


class DoctorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Doctor
        fields = '__all__'


class AppointmentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(
        source='patient.user.username', read_only=True
    )
    doctor_name = serializers.CharField(
        source='doctor.name', read_only=True
    )

    class Meta:
        model = Appointment
        fields = '__all__'


class BillSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(
        source='patient.user.username', read_only=True
    )

    class Meta:
        model = Bill
        fields = '__all__'
