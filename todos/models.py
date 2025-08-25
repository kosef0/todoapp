from django.db import models
from django.utils import timezone


class Todo(models.Model):
    """Todo görevlerini temsil eden model"""
    
    PRIORITY_CHOICES = [
        ('low', 'Düşük'),
        ('medium', 'Orta'),
        ('high', 'Yüksek'),
    ]
    
    title = models.CharField(max_length=200, verbose_name='Başlık')
    description = models.TextField(blank=True, verbose_name='Açıklama')
    completed = models.BooleanField(default=False, verbose_name='Tamamlandı')
    priority = models.CharField(
        max_length=10, 
        choices=PRIORITY_CHOICES, 
        default='medium',
        verbose_name='Öncelik'
    )
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Oluşturulma Tarihi')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Güncellenme Tarihi')
    due_date = models.DateTimeField(null=True, blank=True, verbose_name='Bitiş Tarihi')
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Todo'
        verbose_name_plural = 'Todos'
    
    def __str__(self):
        return self.title
    
    @property
    def is_overdue(self):
        """Görevin süresi geçip geçmediğini kontrol eder"""
        if self.due_date and not self.completed:
            return timezone.now() > self.due_date
        return False
