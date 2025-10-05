from rest_framework import routers
from UserCheckByTitle.views import UserCheckViewSet
from Livenews.views import LiveNewsPrediction, LiveNewsByCategory, CommentViewSet, CommentDetailViewSet, ContactSupportViewSet
from NewsQuiz.views import NewsQuizViewSet

router = routers.SimpleRouter()

router.register(r'usercheck/title', UserCheckViewSet, basename='game')
router.register(r'live', LiveNewsPrediction, basename='live')
router.register(r'quiz', NewsQuizViewSet, basename='quiz')
router.register(r'category/(?P<category>[^/.]+)', LiveNewsByCategory, basename='livenews-by-category')

# Comment routes
router.register(r'news/(?P<news_id>\d+)/comments', CommentViewSet, basename='news-comments')
router.register(r'comments', CommentDetailViewSet, basename='comment-detail')

# Contact support route
router.register(r'contact-support', ContactSupportViewSet, basename='contact-support')

urlpatterns = [
    *router.urls,
]