from django.db import models


# Create your models here.
class Dolbaeb (models.Model):
    name = models.CharField(max_length=255, verbose_name="ФИО")
    def __str__(self) -> str:
        return str(self.name)

class NaPomoyku (models.Model):

    kolvo = models.IntegerField(verbose_name="Количество плат", null=True)
    created_at= models.DateTimeField(auto_now_add=True, verbose_name="Дата и время создания")
    dolbaeb = models.ForeignKey(Dolbaeb, on_delete=models.CASCADE, related_name="na_pomoyku_plat")

    def __str__(self):
        return f"{self.dolbaeb} — {self.kolvo} шт. - создано: {self.created_at}"

class Suchka (models.Model):

    kolvo = models.IntegerField(verbose_name="Количество плат", null=True)
    created_at= models.DateTimeField(auto_now_add=True, verbose_name="Дата и время создания")
    dolbaeb = models.ForeignKey(Dolbaeb, on_delete=models.CASCADE, related_name="sushka_plat")

    def __str__(self):
        return f"{self.dolbaeb} — {self.kolvo} шт. - создано: {self.created_at}"

class Pomoyka (models.Model):

    vannaya1 = models.IntegerField(verbose_name="Количество плат 1", null=True)

    vannaya2 = models.IntegerField(verbose_name="Количество плат 2", null=True)

    vannaya3 = models.IntegerField(verbose_name="Количество плат 3", null=True)

    vannaya4 = models.IntegerField(verbose_name="Количество плат 4", null=True)

    kolvo = models.IntegerField(verbose_name="Количество плат", null=True)
    created_at= models.DateTimeField(auto_now_add=True, verbose_name="Дата и время создания")

    dolbaeb = models.ForeignKey(Dolbaeb, on_delete=models.CASCADE, related_name="pomoyka_plat")

    def __str__(self):
        return f"{self.dolbaeb} — {self.kolvo} шт. - создано: {self.created_at}"

class Korobka (models.Model):
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата и время создания")
    dolbaeb = models.ForeignKey(Dolbaeb, on_delete=models.CASCADE, related_name="korobki")
    korobka_id = models.IntegerField(verbose_name="Номер коробки", null=False)
    box_capacity = models.IntegerField(verbose_name="Вмещаемое количество слоев")
    sloy_capacity = models.IntegerField(verbose_name = "Вместимость слоя")
    current_sloy = models.IntegerField(verbose_name="Текущий слой", default=0)
    def __str__(self) -> str:
        return f"Номер коробки - {self.korobka_id}  Текущий слой - {self.current_sloy} Всего слоев - {self.box_capacity}"

class SloyInBox (models.Model):
    sloy_capacity = models.IntegerField(verbose_name="Максимум плат в слое")
    box = models.ForeignKey(Korobka, on_delete=models.CASCADE, related_name="sloys")
    sloy_id = models.IntegerField(verbose_name="Номер слоя")
    def __str__(self) -> str:
        return f"Вместимость слоя - {self.sloy_capacity}  Номер слоя - {self.sloy_id} Номер коробки - {self.box.korobka_id}"


class PlateInBox (models.Model):
    created_at = models.DateTimeField(auto_now_add=True, verbose_name="Дата и время создания")
    dolbaeb = models.ForeignKey(Dolbaeb, on_delete=models.CASCADE, related_name="plateInBox")
    kolvo = models.IntegerField(verbose_name="Количество Плат")
    sloy_id = models.ForeignKey(SloyInBox, on_delete=models.CASCADE, related_name="plates")
    def __str__(self) -> str:
        return f"Ответственный - {self.dolbaeb}  Количество плат - {self.kolvo} Создано - {self.created_at}"



                                    
    


