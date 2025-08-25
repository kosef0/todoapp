from django.test import TestCase, Client
from django.urls import reverse
from django.utils import timezone
from .models import Todo


class TodoModelTest(TestCase):
    """Todo model test sınıfı"""
    
    def setUp(self):
        self.todo = Todo.objects.create(
            title="Test Todo",
            description="Test açıklaması",
            priority="high"
        )
    
    def test_todo_creation(self):
        """Todo oluşturma testi"""
        self.assertEqual(self.todo.title, "Test Todo")
        self.assertEqual(self.todo.description, "Test açıklaması")
        self.assertEqual(self.todo.priority, "high")
        self.assertFalse(self.todo.completed)
    
    def test_todo_str_method(self):
        """Todo string representation testi"""
        self.assertEqual(str(self.todo), "Test Todo")
    
    def test_is_overdue_property(self):
        """Süresi geçmiş todo testi"""
        # Geçmiş tarih ayarla
        past_date = timezone.now() - timezone.timedelta(days=1)
        self.todo.due_date = past_date
        self.todo.save()
        
        self.assertTrue(self.todo.is_overdue)
        
        # Tamamlanan todo için test
        self.todo.completed = True
        self.todo.save()
        
        self.assertFalse(self.todo.is_overdue)


class TodoViewTest(TestCase):
    """Todo view test sınıfı"""
    
    def setUp(self):
        self.client = Client()
        self.todo = Todo.objects.create(
            title="Test Todo",
            description="Test açıklaması"
        )
    
    def test_todo_list_view(self):
        """Todo liste görünümü testi"""
        response = self.client.get(reverse('todo_list'))
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Test Todo")
    
    def test_add_todo(self):
        """Todo ekleme testi"""
        response = self.client.post(reverse('add_todo'), {
            'title': 'Yeni Todo',
            'description': 'Yeni açıklama',
            'priority': 'medium'
        })
        self.assertEqual(response.status_code, 302)
        self.assertTrue(Todo.objects.filter(title='Yeni Todo').exists())
    
    def test_toggle_todo(self):
        """Todo durum değiştirme testi"""
        response = self.client.post(
            reverse('toggle_todo', kwargs={'todo_id': self.todo.id}),
            HTTP_X_REQUESTED_WITH='XMLHttpRequest'
        )
        self.assertEqual(response.status_code, 200)
        
        # Todo durumunu kontrol et
        self.todo.refresh_from_db()
        self.assertTrue(self.todo.completed)
    
    def test_delete_todo(self):
        """Todo silme testi"""
        response = self.client.post(
            reverse('delete_todo', kwargs={'todo_id': self.todo.id}),
            HTTP_X_REQUESTED_WITH='XMLHttpRequest'
        )
        self.assertEqual(response.status_code, 200)
        self.assertFalse(Todo.objects.filter(id=self.todo.id).exists())
    
    def test_filter_todos(self):
        """Todo filtreleme testi"""
        # Tamamlanmış todo oluştur
        completed_todo = Todo.objects.create(
            title="Tamamlanmış Todo",
            completed=True
        )
        
        # Tamamlanmış todoları filtrele
        response = self.client.get(reverse('todo_list') + '?filter=completed')
        self.assertEqual(response.status_code, 200)
        self.assertContains(response, "Tamamlanmış Todo")
        self.assertNotContains(response, "Test Todo")
