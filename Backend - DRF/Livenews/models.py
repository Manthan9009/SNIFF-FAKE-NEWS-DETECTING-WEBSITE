from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class LiveNews(models.Model):
    """Creates model to store news get from an API
    and predicts in real life."""
    title = models.CharField(max_length=2000)
    publication_date = models.DateTimeField()
    news_category = models.CharField(max_length=200)
    prediction = models.BooleanField(default=True)
    section_id = models.CharField(max_length=200)
    section_name = models.CharField(max_length=200)
    type = models.CharField(max_length=200)
    web_url = models.CharField(max_length=600)
    img_url = models.CharField(max_length=600)

    def __str__(self):
        return self.title

class Comment(models.Model):
    """Model to store comments on news articles"""
    news = models.ForeignKey(LiveNews, on_delete=models.CASCADE, related_name='comments')
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'Comment by {self.user.username} on {self.news.title}'

class ContactSupport(models.Model):
    """Model to store contact support form submissions"""
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_resolved = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f'Support request from {self.name} - {self.subject}'
