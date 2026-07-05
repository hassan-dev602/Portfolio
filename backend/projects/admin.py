from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("id","title","live_demo_link","github_link",)
    search_fields = ("title","description","details",)
    list_per_page = 10