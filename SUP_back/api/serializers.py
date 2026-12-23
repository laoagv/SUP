from rest_framework import serializers
from .models import NaPomoyku, Suchka, Pomoyka, Dolbaeb, Korobka, PlateInBox, SloyInBox

class NaPomoykuSerializer (serializers.ModelSerializer):
    dolbaeb = serializers.SlugRelatedField(
        queryset=Dolbaeb.objects.all(),
        slug_field='name'  # Вместо 'name' укажите имя текстового поля из вашей модели Dolbaeb (например 'title', 'username' и т.д.)
    )
    class Meta:
        model = NaPomoyku
        fields = '__all__'

class SuchkaSerializer(serializers.ModelSerializer):
    dolbaeb = serializers.SlugRelatedField(
        queryset=Dolbaeb.objects.all(),
        slug_field='name'  # Вместо 'name' укажите имя текстового поля из вашей модели Dolbaeb (например 'title', 'username' и т.д.)
    )
    class Meta:
        model = Suchka
        fields = '__all__'

class PomoykaSerializer(serializers.ModelSerializer):
    dolbaeb = serializers.SlugRelatedField(
        queryset=Dolbaeb.objects.all(),
        slug_field='name'  # Вместо 'name' укажите имя текстового поля из вашей модели Dolbaeb (например 'title', 'username' и т.д.)
    )
    class Meta:
        model = Pomoyka 
        fields = '__all__'

class DolbaebSerializer(serializers.ModelSerializer):
    class Meta:
        model = Dolbaeb
        fields = '__all__'


class PlateInBoxSerializer(serializers.ModelSerializer):
    dolbaeb = serializers.SlugRelatedField(
        queryset=Dolbaeb.objects.all(),
        slug_field='name'  # Вместо 'name' укажите имя текстового поля из вашей модели Dolbaeb (например 'title', 'username' и т.д.)
    )
    class Meta:
        model= PlateInBox
        fields = '__all__'

class SloyInBoxSerializer(serializers.ModelSerializer):
    plates = serializers.SerializerMethodField()

    class Meta:
        model = SloyInBox
        fields = '__all__'

    def get_plates(self, obj):
        # Отдаём платы в обратном порядке (новые сверху)
        plates = obj.plates.all().order_by('-id')
        return PlateInBoxSerializer(plates, many=True).data

class KorobkiSerializer(serializers.ModelSerializer):
    total_plates = serializers.SerializerMethodField()
    sloys = serializers.SerializerMethodField()
    total_plates_operations = serializers.SerializerMethodField()
    dolbaeb = serializers.StringRelatedField(read_only=True)
    class Meta:
        model = Korobka
        fields = "__all__"

    def get_total_plates(self, obj):
        total = 0
        for sloy in obj.sloys.all():
            for plate in sloy.plates.all():
                total += plate.kolvo
        return total

    def get_total_plates_operations(self, obj):
        count = 0
        for sloy in obj.sloys.all():
            count += sloy.plates.count()
        return count
    def get_sloys(self, obj):
        # Отдаём слои в обратном порядке (верхние сверху)
        sloys = obj.sloys.filter(plates__isnull=False).distinct().order_by('-id')
        return SloyInBoxSerializer(sloys, many=True).data


