from rest_framework.response import Response
from rest_framework import viewsets, generics
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action

import requests
from bs4 import BeautifulSoup

from .models import LiveNews, Comment, ContactSupport
from .serializers import LiveNewsSerializer, LiveNewsDetailedSerializer, CommentSerializer, ContactSupportSerializer
# from News.model import load_models  # OLD MODEL - COMMENTED OUT

# NEW IMPORT - Import from separate model file
from News.fake_news_detector import predict_fake_news

import threading
import time

def get_new_news_from_api_and_update():
    """Gets news from the guardian news using it's API"""
    response = requests.get("https://content.guardianapis.com/search?api-key=e705adff-ca49-414e-89e2-7edede919e2e")
    # response = requests.get("https://content.guardianapis.com/search?api-key=9252ee0a-c291-4039-8e09-7bfeb0a1e620")

    try:
        news_data = response.json()
    except Exception as e:
        print("Failed to parse JSON:", e)
        return
    
    # print("API Response:", news_data)

    if not news_data.get("response") or not news_data["response"].get("results"):
        print("API did not return results")
        return

    news_titles = [article["webTitle"] for article in news_data["response"]["results"]]
    news_publication_dates = [article["webPublicationDate"] for article in news_data["response"]["results"]]
    news_categories = []

    for article in news_data["response"]["results"]:
        try:
            news_categories.append(article["pillarName"])
        except KeyError:
            news_categories.append("Undefined")
    # news_categories = [article["pillarName"] for article in news_data["response"]["results"]]
    section_id = [article["sectionId"] for article in news_data["response"]["results"]]
    section_name = [article["sectionName"] for article in news_data["response"]["results"]]
    type = [article["type"] for article in news_data["response"]["results"]]
    web_url = [article["webUrl"] for article in news_data["response"]["results"]]

    # OLD MODEL LOADING - COMMENTED OUT
    # nb_model, vect_model = load_models()

    def scrap_img_from_web(url):
        print(url)
        r = requests.get(url)
        if r.status_code != 200:
            return "None"
        web_content = r.content
        soup = BeautifulSoup(web_content, 'html.parser')
        imgs = soup.find_all('article')[0].find_all('img', class_='dcr-evn1e9')
        img_urls = []
        for img in imgs:
            src = img.get("src")
            img_urls.append(src)
        
        if not img_urls:
            return "None"
        return img_urls[0]

    for i in range(len(news_titles)):
            title_ = news_titles[i]
            publication_date_ = news_publication_dates[i]
            category_ = news_categories[i]
            section_id_ = section_id[i]
            section_name_ = section_name[i]
            type_ = type[i]
            web_url_ = web_url[i]
            

            if not LiveNews.objects.filter(web_url=web_url_).exists():
                
                # OLD MODEL PREDICTION - COMMENTED OUT
                # vectorized_text = vect_model.transform([title_])
                # prediction = nb_model.predict(vectorized_text)
                # prediction_bool = True if prediction[0] == 1 else False

                # NEW MODEL PREDICTION - Using imported function
                prediction_bool = predict_fake_news(title_)

                img_url_ = scrap_img_from_web(web_url_)
                
                news_article = LiveNews(
                    title=title_,
                    publication_date=publication_date_,
                    news_category=category_,
                    prediction=prediction_bool,
                    section_id=section_id_,
                    section_name=section_name_,
                    type=type_,
                    web_url=web_url_,
                    img_url=img_url_,
                )

                news_article.save()

def auto_refresh_news():
    get_new_news_from_api_and_update()
    
    interval = 300
    while True:
        print("Thread running!")
        get_new_news_from_api_and_update()
        time.sleep(interval)

auto_refresh_thread = threading.Thread(target=auto_refresh_news)
auto_refresh_thread.daemon = True
auto_refresh_thread.start()

class LiveNewsPrediction(viewsets.ViewSet):
    http_method_names = ('get', 'post', )

    def list(self, request):
        """Handles GET request by displaying all newly retrieved in database."""
        all_live_news = LiveNews.objects.all().order_by('-id')[:20]

        serializer = LiveNewsDetailedSerializer(all_live_news, many=True)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def retrieve(self, request, pk=None):
        """Get's all data from a specific id in database."""
        try:
            news_prediction = LiveNews.objects.get(pk=pk)
        except LiveNews.DoesNotExist:
            return Response({"error": "News not found"}, status=404)
        
        serializer = LiveNewsDetailedSerializer(news_prediction)

        return Response(serializer.data, status=status.HTTP_200_OK)

    def create(self, request):
        """Check single news title for fake news detection"""
        title = request.data.get('title', '').strip()
        
        if not title:
            return Response(
                {"error": "Please provide a news title"}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Use the imported model to predict with confidence
        result = predict_fake_news(title, return_confidence=True)
        
        response_data = {
            "title": title,
            "prediction": result["label"],
            "is_real": result["prediction"],
            "confidence": result["confidence"],
            "confidence_percentage": f"{result['confidence'] * 100:.1f}%"
        }
        
        return Response(response_data, status=status.HTTP_200_OK)

class LiveNewsByCategory(viewsets.ViewSet):
    def list(self, request, category=None):
        if category is not None:
            live_news = LiveNews.objects.filter(news_category=category).order_by('-id')
            serializer = LiveNewsDetailedSerializer(live_news, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        else:
            return Response({'error': 'Category not provided in the URL'}, status=status.HTTP_400_BAD_REQUEST)

class CommentViewSet(viewsets.ModelViewSet):
    """ViewSet for handling comments on news articles"""
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        news_id = self.kwargs.get('news_id')
        if news_id:
            return Comment.objects.filter(news_id=news_id)
        return Comment.objects.none()
    
    def perform_create(self, serializer):
        news_id = self.kwargs.get('news_id')
        serializer.save(
            news_id=news_id,
            user=self.request.user
        )


class CommentDetailViewSet(viewsets.ModelViewSet):
    """ViewSet for handling individual comment operations"""
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticated]
    queryset = Comment.objects.all()
    
    def perform_update(self, serializer):
        # Only allow users to edit their own comments
        if serializer.instance.user != self.request.user:
            raise PermissionError("You can only edit your own comments")
        serializer.save()
    
    def perform_destroy(self, instance):
        # Only allow users to delete their own comments
        if instance.user != self.request.user:
            raise PermissionError("You can only delete your own comments")
        instance.delete()


class ContactSupportViewSet(viewsets.ModelViewSet):
    """ViewSet for handling contact support form submissions"""
    serializer_class = ContactSupportSerializer
    permission_classes = []  # Allow anyone to submit contact form
    
    def get_queryset(self):
        # Only authenticated users can view submissions
        if self.request.user.is_authenticated:
            return ContactSupport.objects.all()
        return ContactSupport.objects.none()
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({
                'message': 'Your message has been sent successfully. We will get back to you soon.',
                'status': 'success'
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['patch'])
    def mark_resolved(self, request, pk=None):
        """Mark a support request as resolved (admin only)"""
        if not request.user.is_staff:
            return Response({'error': 'Permission denied'}, status=status.HTTP_403_FORBIDDEN)
        
        contact = self.get_object()
        contact.is_resolved = True
        contact.save()
        return Response({'message': 'Support request marked as resolved'})
