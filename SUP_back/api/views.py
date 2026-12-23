from rest_framework.viewsets import ModelViewSet
from django.shortcuts import get_object_or_404
from rest_framework.response import Response
from .models import NaPomoyku, PlateInBox, SloyInBox, Suchka, Pomoyka, Dolbaeb, Korobka
from .serializers import NaPomoykuSerializer, SuchkaSerializer, PomoykaSerializer, DolbaebSerializer, KorobkiSerializer
from datetime import datetime 
from django.utils import timezone
from django.db.models import Sum

from api import serializers

class DailyFilterMixin:
    def get_target_date(self):
        date_str = self.request.query_params.get('date')
        if date_str:
            try:
                return datetime.strptime(date_str, '%Y-%m-%d').date()
            except ValueError:
                pass
        return timezone.localdate()

    def get_queryset(self):
        qs = super().get_queryset()
        # Фильтруем по дате только при получении списка (GET /api/napomoyku/)
        # Чтобы удаление (DELETE /api/napomoyku/5/) работало для любых дат!
        if self.action == 'list':
            target_date = self.get_target_date()
            return qs.filter(created_at__date=target_date)
        return qs

    def list(self, request, *args, **kwargs):
        queryset = self.filter_queryset(self.get_queryset())
        target_date = self.get_target_date()

        # Считаем сумму за день (проверь, что поле называется 'kolvo')
        total_sum = queryset.aggregate(total=Sum('kolvo'))['total'] or 0

        # Ищем соседние даты с записями в этой же таблице

        serializer = self.get_serializer(queryset, many=True)
        return Response({
            'total_sum': total_sum,
            'results': serializer.data
        })


class DolbaebViewSet(ModelViewSet):
    queryset = Dolbaeb.objects.all().order_by('name')
    serializer_class = DolbaebSerializer

class NaPomoykuViewSet(DailyFilterMixin, ModelViewSet):
    queryset = NaPomoyku.objects.all().order_by('-created_at')
    serializer_class = NaPomoykuSerializer

class SuchkaViewSet(DailyFilterMixin, ModelViewSet):
    queryset = Suchka.objects.all().order_by('-created_at')
    serializer_class = SuchkaSerializer

class KorobkaViewSet(ModelViewSet):
    queryset = Korobka.objects.all().order_by('-created_at')
    serializer_class = KorobkiSerializer
    
    def perform_create(self, serializer):
        dolbaebName = self.request.data.get("dolbaeb")
        dolbaeb = get_object_or_404(Dolbaeb, name=dolbaebName)
        parent_instance = serializer.save(dolbaeb=dolbaeb)
        sloys = [SloyInBox(box = parent_instance, sloy_capacity = parent_instance.sloy_capacity, sloy_id=i)
                for i in range(parent_instance.box_capacity)
                 ]
        SloyInBox.objects.bulk_create(sloys)

    def partial_update(self, request, *args, **kwargs):
        kolvo = int(request.data.get("kolvo"))
        dolbaebName = request.data.get("dolbaeb")
        dolbaeb = get_object_or_404(Dolbaeb, name=dolbaebName)
        box = self.get_object()
        sloys = list(box.sloys.all().order_by("id"))
        while kolvo !=0:
            current_sloy = box.current_sloy
            sloy = sloys[current_sloy]
            currentPlatesInSloy = 0
            if sloy.plates != None:
                for plate in sloy.plates.all():
                    currentPlatesInSloy+=plate.kolvo
            if sloy.sloy_capacity-currentPlatesInSloy >= kolvo:
                PlateInBox.objects.create(kolvo = kolvo, dolbaeb=dolbaeb, sloy_id=sloy)
                if currentPlatesInSloy+kolvo == sloy.sloy_capacity:
                    box.current_sloy = current_sloy+1
                    box.save()
                kolvo=0
            else:
                kolvo = kolvo + currentPlatesInSloy - sloy.sloy_capacity
                overcap = sloy.sloy_capacity - currentPlatesInSloy
                PlateInBox.objects.create(dolbaeb=dolbaeb, sloy_id=sloy, kolvo=overcap)
                box.current_sloy = current_sloy+1
                box.save()
                if current_sloy>=len(sloys)-1: break
        serializer = self.get_serializer(box)
        return Response(serializer.data)


class PomoykaViewSet(DailyFilterMixin, ModelViewSet):
    queryset = Pomoyka.objects.all().order_by('-created_at')
    serializer_class = PomoykaSerializer

    def partial_update(self, request, *args, **kwargs):
        instance = self.get_object() 
        next_records = list(
            Pomoyka.objects.filter(created_at__gt=instance.created_at)
            .order_by('created_at')[:4]
        )
        fields = ['vannaya1','vannaya2','vannaya3','vannaya4','kolvo']
        records = [instance]+next_records
        new_kolvo = request.data.get('kolvo')
        for record, field_name in zip(records, fields):
            setattr(record, field_name, new_kolvo)
        Pomoyka.objects.bulk_update(records, fields)
        serializer = self.get_serializer(instance)
        return Response(serializer.data)

    def perform_create(self, serializer):
        new_kolvo = serializer.validated_data.get('kolvo', 0)
        last_record = Pomoyka.objects.all().order_by('-created_at').first()

        if last_record:
            kolvo = last_record.vannaya4

            vannaya4 = last_record.vannaya3
            vannaya3 = last_record.vannaya2
            vannaya2 = last_record.vannaya1
            vannaya1 = new_kolvo
        else:
            kolvo = None
            vannaya4 = None
            vannaya3 = None
            vannaya2 = None
            vannaya1 = new_kolvo

        serializer.save(
                vannaya1 = vannaya1,
                vannaya2 = vannaya2,
                vannaya3 = vannaya3,
                vannaya4 = vannaya4,
                kolvo = kolvo
                )
# Create your views here.
