from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import NaPomoykuViewSet, SuchkaViewSet, PomoykaViewSet, DolbaebViewSet, KorobkaViewSet

router = DefaultRouter()
router.register(r'napomoyku', NaPomoykuViewSet, basename="napomoyku")

router.register(r'suchka', SuchkaViewSet, basename="suchka")

router.register(r'pomoyka', PomoykaViewSet, basename="pomoyka")


router.register(r'dolbaeb', DolbaebViewSet, basename="dolbaeb")

router.register(r'korobka', KorobkaViewSet, basename="korobka")
urlpatterns = [
    path('', include(router.urls)),
        ]
