from django.db import models


class Project(models.Model):
    project_image = models.ImageField(upload_to="projects/")
    title = models.CharField(max_length=200)
    description = models.TextField(help_text="Short description for project card")
    details = models.TextField(help_text="Complete project details for Read More page")
    live_demo_link = models.URLField(blank=True)
    github_link = models.URLField(blank=True)

    def __str__(self):
        return self.title