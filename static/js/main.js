// TodoApp JavaScript Functions
document.addEventListener('DOMContentLoaded', function() {
    // CSRF Token Setup
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;
    
    // Initialize all event listeners
    initializeEventListeners();
    
    // Add fade-in animation to todo cards
    addFadeInAnimation();
    
    // Initialize tooltips
    initializeTooltips();
});

function initializeEventListeners() {
    // Checkbox toggle functionality
    document.querySelectorAll('.todo-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            toggleTodoStatus(this);
        });
    });
    
    // Delete todo functionality
    document.querySelectorAll('.delete-todo').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            deleteTodo(this);
        });
    });
    
    // Edit todo functionality
    document.querySelectorAll('.edit-todo').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            editTodo(this);
        });
    });
    
    // Clear completed todos
    const clearCompletedBtn = document.getElementById('clearCompleted');
    if (clearCompletedBtn) {
        clearCompletedBtn.addEventListener('click', function() {
            clearCompletedTodos();
        });
    }
    
    // Edit form submission
    const editForm = document.getElementById('editTodoForm');
    if (editForm) {
        editForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitEditForm(this);
        });
    }
    
    // Auto-save for forms (keydown delays)
    setupAutoSave();
    
    // Keyboard shortcuts
    setupKeyboardShortcuts();
    
    // Real-time search
    setupRealtimeSearch();
}

function toggleTodoStatus(checkbox) {
    const todoId = checkbox.dataset.todoId;
    const todoCard = checkbox.closest('.todo-card');
    const isCompleted = checkbox.checked;
    
    // Show loading state
    showLoadingSpinner(checkbox);
    
    fetch(`/toggle/${todoId}/`, {
        method: 'POST',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRFToken': getCsrfToken(),
            'Content-Type': 'application/json',
        },
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Update UI
            updateTodoCardStatus(todoCard, isCompleted);
            showNotification(data.message, 'success');
            
            // Add animation
            if (isCompleted) {
                celebrateCompletion(todoCard);
            }
        } else {
            // Revert checkbox state
            checkbox.checked = !isCompleted;
            showNotification('Bir hata oluştu!', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        checkbox.checked = !isCompleted;
        showNotification('Bağlantı hatası!', 'error');
    })
    .finally(() => {
        hideLoadingSpinner(checkbox);
    });
}

function deleteTodo(button) {
    const todoId = button.dataset.todoId;
    const todoCard = button.closest('.todo-card');
    
    // Confirmation dialog with custom styling
    showConfirmDialog(
        'Görevi Sil',
        'Bu görevi silmek istediğinizden emin misiniz?',
        'Sil',
        'İptal'
    ).then(confirmed => {
        if (confirmed) {
            // Show loading
            showLoadingSpinner(button);
            
            fetch(`/delete/${todoId}/`, {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRFToken': getCsrfToken(),
                },
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Animate removal
                    animateRemoval(todoCard);
                    showNotification(data.message, 'success');
                } else {
                    showNotification('Silme işlemi başarısız!', 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Bağlantı hatası!', 'error');
            })
            .finally(() => {
                hideLoadingSpinner(button);
            });
        }
    });
}

function editTodo(button) {
    const todoId = button.dataset.todoId;
    const todoCard = button.closest('.todo-card');
    
    // Get current todo data
    const title = todoCard.querySelector('.card-title').textContent.trim();
    const description = todoCard.querySelector('.card-text')?.textContent.trim() || '';
    
    // Populate edit form
    document.getElementById('editTitle').value = title;
    document.getElementById('editDescription').value = description;
    
    // Set form action
    document.getElementById('editTodoForm').action = `/edit/${todoId}/`;
    
    // Store todo ID for form submission
    document.getElementById('editTodoForm').dataset.todoId = todoId;
}

function submitEditForm(form) {
    const todoId = form.dataset.todoId;
    const formData = new FormData(form);
    
    // Show loading
    const submitBtn = form.querySelector('button[type="submit"]');
    showLoadingSpinner(submitBtn);
    
    fetch(`/edit/${todoId}/`, {
        method: 'POST',
        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRFToken': getCsrfToken(),
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            showNotification(data.message, 'success');
            // Close modal and refresh page
            bootstrap.Modal.getInstance(document.getElementById('editTodoModal')).hide();
            setTimeout(() => location.reload(), 500);
        } else {
            showNotification('Güncelleme başarısız!', 'error');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showNotification('Bağlantı hatası!', 'error');
    })
    .finally(() => {
        hideLoadingSpinner(submitBtn);
    });
}

function clearCompletedTodos() {
    const completedTodos = document.querySelectorAll('.todo-card.completed');
    
    if (completedTodos.length === 0) {
        showNotification('Tamamlanmış görev bulunmuyor!', 'info');
        return;
    }
    
    showConfirmDialog(
        'Tamamlananları Temizle',
        `${completedTodos.length} tamamlanan görevi silmek istediğinizden emin misiniz?`,
        'Temizle',
        'İptal'
    ).then(confirmed => {
        if (confirmed) {
            fetch('/clear-completed/', {
                method: 'POST',
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRFToken': getCsrfToken(),
                },
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Animate removal of completed todos
                    completedTodos.forEach(todo => {
                        animateRemoval(todo);
                    });
                    showNotification(data.message, 'success');
                } else {
                    showNotification('Temizleme başarısız!', 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showNotification('Bağlantı hatası!', 'error');
            });
        }
    });
}

// Utility Functions
function getCsrfToken() {
    return document.querySelector('[name=csrfmiddlewaretoken]').value;
}

function showLoadingSpinner(element) {
    const originalHTML = element.innerHTML;
    element.dataset.originalHtml = originalHTML;
    element.innerHTML = '<span class="spinner"></span>';
    element.disabled = true;
}

function hideLoadingSpinner(element) {
    element.innerHTML = element.dataset.originalHtml;
    element.disabled = false;
}

function updateTodoCardStatus(todoCard, isCompleted) {
    const title = todoCard.querySelector('.card-title');
    
    if (isCompleted) {
        todoCard.classList.add('completed');
        title.classList.add('text-decoration-line-through', 'text-muted');
    } else {
        todoCard.classList.remove('completed');
        title.classList.remove('text-decoration-line-through', 'text-muted');
    }
}

function celebrateCompletion(todoCard) {
    // Add celebration animation
    todoCard.style.animation = 'pulse 0.6s ease-in-out';
    
    // Create confetti effect
    createConfetti(todoCard);
    
    setTimeout(() => {
        todoCard.style.animation = '';
    }, 600);
}

function createConfetti(element) {
    const colors = ['#667eea', '#764ba2', '#10b981', '#f59e0b'];
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 10; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${rect.left + Math.random() * rect.width}px;
            top: ${rect.top + Math.random() * rect.height}px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            animation: confettiFall 1s ease-out forwards;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 1000);
    }
}

function animateRemoval(element) {
    element.style.animation = 'slideOut 0.3s ease-in forwards';
    setTimeout(() => {
        element.remove();
        updateEmptyState();
    }, 300);
}

function updateEmptyState() {
    const todoContainer = document.getElementById('todoContainer');
    if (todoContainer && todoContainer.children.length === 0) {
        location.reload(); // Reload to show empty state
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show notification-toast`;
    notification.innerHTML = `
        <i class="fas fa-${getIconForType(type)} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add styles for floating notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        border-radius: 15px;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

function getIconForType(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-triangle',
        'warning': 'exclamation-circle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function showConfirmDialog(title, message, confirmText, cancelText) {
    return new Promise((resolve) => {
        // Create modal HTML
        const modalHTML = `
            <div class="modal fade" id="confirmModal" tabindex="-1">
                <div class="modal-dialog modal-dialog-centered">
                    <div class="modal-content">
                        <div class="modal-header bg-warning">
                            <h5 class="modal-title">
                                <i class="fas fa-exclamation-triangle me-2"></i>
                                ${title}
                            </h5>
                        </div>
                        <div class="modal-body">
                            <p class="mb-0">${message}</p>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">${cancelText}</button>
                            <button type="button" class="btn btn-danger" id="confirmBtn">${confirmText}</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to page
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        const modal = new bootstrap.Modal(document.getElementById('confirmModal'));
        const confirmBtn = document.getElementById('confirmBtn');
        
        confirmBtn.addEventListener('click', () => {
            modal.hide();
            resolve(true);
        });
        
        document.getElementById('confirmModal').addEventListener('hidden.bs.modal', () => {
            document.getElementById('confirmModal').remove();
            resolve(false);
        });
        
        modal.show();
    });
}

function addFadeInAnimation() {
    const todoCards = document.querySelectorAll('.todo-card');
    todoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function initializeTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

function setupAutoSave() {
    const inputs = document.querySelectorAll('input[type="text"], textarea');
    inputs.forEach(input => {
        let timeout;
        input.addEventListener('input', () => {
            clearTimeout(timeout);
            input.classList.add('saving');
            
            timeout = setTimeout(() => {
                input.classList.remove('saving');
                input.classList.add('saved');
                
                setTimeout(() => {
                    input.classList.remove('saved');
                }, 1000);
            }, 500);
        });
    });
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + N: New todo
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            const addModal = new bootstrap.Modal(document.getElementById('addTodoModal'));
            addModal.show();
            setTimeout(() => {
                document.getElementById('title').focus();
            }, 300);
        }
        
        // Ctrl/Cmd + K: Quick search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.getElementById('quickSearch');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // ESC: Close modals
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.show');
            modals.forEach(modal => {
                bootstrap.Modal.getInstance(modal)?.hide();
            });
        }
    });
}

function setupRealtimeSearch() {
    // Add search input to filter section
    const filterSection = document.querySelector('.card-body .row');
    if (filterSection && !document.getElementById('quickSearch')) {
        const searchHTML = `
            <div class="col-12 mt-3">
                <div class="input-group">
                    <span class="input-group-text">
                        <i class="fas fa-search"></i>
                    </span>
                    <input type="text" class="form-control" id="quickSearch" placeholder="Görevlerde ara... (Ctrl+K)">
                </div>
            </div>
        `;
        filterSection.insertAdjacentHTML('beforeend', searchHTML);
        
        // Add search functionality
        const searchInput = document.getElementById('quickSearch');
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const todoCards = document.querySelectorAll('.todo-card');
            
            todoCards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                const description = card.querySelector('.card-text')?.textContent.toLowerCase() || '';
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.closest('.col-12').style.display = 'block';
                } else {
                    card.closest('.col-12').style.display = 'none';
                }
            });
        });
    }
}

// CSS Animations (added via JavaScript)
const style = document.createElement('style');
style.textContent = `
    @keyframes confettiFall {
        to {
            transform: translateY(200px) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes slideOut {
        to {
            transform: translateX(-100%);
            opacity: 0;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .saving {
        border-color: #f59e0b !important;
        box-shadow: 0 0 0 0.2rem rgba(245, 158, 11, 0.25) !important;
    }
    
    .saved {
        border-color: #10b981 !important;
        box-shadow: 0 0 0 0.2rem rgba(16, 185, 129, 0.25) !important;
    }
`;
document.head.appendChild(style);
