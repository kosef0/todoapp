from django.shortcuts import render, get_object_or_404, redirect
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.utils import timezone
from django.contrib import messages
from .models import Todo
import json


def todo_list(request):
    """Ana todo listesi sayfası"""
    todos = Todo.objects.all()
    
    # Filtreleme
    filter_type = request.GET.get('filter', 'all')
    if filter_type == 'completed':
        todos = todos.filter(completed=True)
    elif filter_type == 'pending':
        todos = todos.filter(completed=False)
    elif filter_type == 'overdue':
        todos = todos.filter(
            due_date__lt=timezone.now(),
            completed=False
        )
    
    # Öncelik sıralaması
    sort_by = request.GET.get('sort', 'created_at')
    if sort_by == 'priority':
        todos = todos.order_by('-priority', '-created_at')
    elif sort_by == 'due_date':
        todos = todos.order_by('due_date', '-created_at')
    
    context = {
        'todos': todos,
        'filter_type': filter_type,
        'sort_by': sort_by,
    }
    return render(request, 'todos/todo_list.html', context)


def add_todo(request):
    """Yeni todo ekleme"""
    if request.method == 'POST':
        title = request.POST.get('title')
        description = request.POST.get('description', '')
        priority = request.POST.get('priority', 'medium')
        due_date = request.POST.get('due_date')
        
        if title:
            todo = Todo.objects.create(
                title=title,
                description=description,
                priority=priority,
                due_date=due_date if due_date else None
            )
            messages.success(request, f'"{title}" başarıyla eklendi!')
            return redirect('todo_list')
        else:
            messages.error(request, 'Başlık alanı gereklidir!')
    
    return redirect('todo_list')


def toggle_todo(request, todo_id):
    """Todo durumunu değiştirme (tamamlandı/beklemede)"""
    todo = get_object_or_404(Todo, id=todo_id)
    todo.completed = not todo.completed
    todo.save()
    
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        return JsonResponse({
            'success': True,
            'completed': todo.completed,
            'message': f'"{todo.title}" {"tamamlandı" if todo.completed else "beklemede"} olarak işaretlendi!'
        })
    
    return redirect('todo_list')


def delete_todo(request, todo_id):
    """Todo silme"""
    todo = get_object_or_404(Todo, id=todo_id)
    title = todo.title
    todo.delete()
    
    if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
        return JsonResponse({
            'success': True,
            'message': f'"{title}" başarıyla silindi!'
        })
    
    messages.success(request, f'"{title}" başarıyla silindi!')
    return redirect('todo_list')


def edit_todo(request, todo_id):
    """Todo düzenleme"""
    todo = get_object_or_404(Todo, id=todo_id)
    
    if request.method == 'POST':
        todo.title = request.POST.get('title', todo.title)
        todo.description = request.POST.get('description', todo.description)
        todo.priority = request.POST.get('priority', todo.priority)
        due_date = request.POST.get('due_date')
        todo.due_date = due_date if due_date else None
        todo.save()
        
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({
                'success': True,
                'message': f'"{todo.title}" başarıyla güncellendi!'
            })
        
        messages.success(request, f'"{todo.title}" başarıyla güncellendi!')
        return redirect('todo_list')
    
    return redirect('todo_list')


@csrf_exempt
def clear_completed(request):
    """Tamamlanan tüm todoları silme"""
    if request.method == 'POST':
        completed_todos = Todo.objects.filter(completed=True)
        count = completed_todos.count()
        completed_todos.delete()
        
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({
                'success': True,
                'message': f'{count} tamamlanan görev silindi!'
            })
        
        messages.success(request, f'{count} tamamlanan görev silindi!')
    
    return redirect('todo_list')
