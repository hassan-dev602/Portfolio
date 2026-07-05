from rest_framework import serializers

from .models import Project


class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project

        fields = [
            "id",
            "project_image",
            "title",
            "description",
            "details",
            "live_demo_link",
            "github_link",
        ]

        read_only_fields = ["id"]