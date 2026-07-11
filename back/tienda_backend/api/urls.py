from django.urls import path
from .views import get_items, get_item, register, login_view,comprar_item

urlpatterns = [
    path("register/", register),
    path("login/", login_view),
    path("items/", get_items),
    path("items/<int:id>/", get_item),
    path('comprar/<int:id>/', comprar_item),
]