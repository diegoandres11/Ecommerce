from django.db import models

# Create your models here.

class Item(models.Model):
    id = models.IntegerField(primary_key=True)
    description = models.CharField(max_length=255)
    price = models.FloatField()
    image = models.URLField(max_length=500, blank=True, null=True)
    talla = models.CharField(max_length=5)
    stock = models.IntegerField(default=0)

    class Meta:
        db_table = "items"  

