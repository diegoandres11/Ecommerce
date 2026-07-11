from django.shortcuts import render
from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Item
from .serializers import ItemSerializer
from django.contrib.auth.models import User
from django.http import JsonResponse
import json
from django.views.decorators.csrf import csrf_exempt
from django.contrib.auth import authenticate, login
from django.views.decorators.http import require_POST

@csrf_exempt
def login_view(request):

    if request.method == "POST":

        data = json.loads(request.body)

        username = data.get("username")
        password = data.get("password")

        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request, user)

            return JsonResponse({
                "message": "Login exitoso",
                "username": user.username
            })

        else:
            return JsonResponse({
                "error": "Credenciales inválidas"
            }, status=400)

    return JsonResponse({"error": "Método no permitido"}, status=405)

@csrf_exempt
def register(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        email = data.get("email")
        password = data.get("password")

        if User.objects.filter(username=username).exists():
            return JsonResponse({"error":"El usuario ya existe"}, status=400)

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password
        )

        return JsonResponse({"message":"Usuario creado correctamente"})

@api_view(["GET"])
def get_items(request):

    talla = request.GET.get("talla")  

    if talla:
        items = Item.objects.filter(talla__iexact=talla)
    else:
        items = Item.objects.all()

    serializer = ItemSerializer(items, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def get_item(request, id):
    try:
        item = Item.objects.get(pk=id)
    except Item.DoesNotExist:
        return Response({"error": "Item no encontrado"}, status=404)

    serializer = ItemSerializer(item)
    return Response(serializer.data)

@csrf_exempt
@require_POST
def comprar_item(request, id):
    try:
        item = Item.objects.get(id=id)

        if item.stock > 0:
            item.stock -= 1
            item.save()
            return JsonResponse({"message": "Compra realizada", "stock": item.stock})
        else:
            return JsonResponse({"error": "Sin stock"}, status=400)

    except Item.DoesNotExist:
        return JsonResponse({"error": "Item no encontrado"}, status=404)