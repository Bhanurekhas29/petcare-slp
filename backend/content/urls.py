from django.urls import path
from . import views

urlpatterns = [
    path('page-content/', views.page_content, name='page-content'),
    path('contact/', views.ContactMessageCreateView.as_view(), name='contact-create'),
]
