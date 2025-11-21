from django.urls import path
from .views import DisplayTruthTableAPIView

urlpatterns = [
    path('display_truth_table/', DisplayTruthTableAPIView.as_view(), name='display_truth_table'),
]
