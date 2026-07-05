from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response


class ProjectPagination(PageNumberPagination):
    page_size = 3
    page_query_param = "page"

    def get_paginated_response(self, data):
        return Response({
            "total_projects": self.page.paginator.count,
            "total_pages": self.page.paginator.num_pages,
            "current_page": self.page.number,
            "next_page": self.get_next_link(),
            "previous_page": self.get_previous_link(),
            "projects": data,
        })