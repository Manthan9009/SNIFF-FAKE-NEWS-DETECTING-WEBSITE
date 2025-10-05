from rest_framework import serializers
from .models import LiveNews, Comment, ContactSupport


class CommentSerializer(serializers.ModelSerializer):
    """Serializer for Comment model"""
    user_username = serializers.CharField(source='user.username', read_only=True)
    user_email = serializers.CharField(source='user.email', read_only=True)
    
    class Meta:
        model = Comment
        fields = ['id', 'content', 'created_at', 'updated_at', 'user_username', 'user_email']
        read_only_fields = ['id', 'created_at', 'updated_at', 'user_username', 'user_email']


class ContactSupportSerializer(serializers.ModelSerializer):
    """Serializer for ContactSupport model"""
    class Meta:
        model = ContactSupport
        fields = ['id', 'name', 'email', 'subject', 'message', 'created_at', 'is_resolved']
        read_only_fields = ['id', 'created_at', 'is_resolved']


class LiveNewsSerializer(serializers.ModelSerializer):
    """Serializes the required fields from the `LiveNews` model"""
    class Meta:
        model = LiveNews
        fields = (
                    'id',
                    'title',
                    'publication_date',
                    'news_category',
                    'prediction',
                    'section_id',
                    'section_name',
                    'type',
                    'web_url',
                    'img_url'
                )


class LiveNewsDetailedSerializer(serializers.ModelSerializer):
    """Serializes the required fields from the `LiveNews` model with comments count"""
    comments_count = serializers.SerializerMethodField()
    
    class Meta:
        model = LiveNews
        fields = (
                    'id',
                    'title',
                    'publication_date',
                    'news_category',
                    'prediction',
                    'section_id',
                    'section_name',
                    'type',
                    'web_url',
                    'img_url',
                    'comments_count'
                )
    
    def get_comments_count(self, obj):
        return obj.comments.count()
