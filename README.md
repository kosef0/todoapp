# TodoApp - Modern Görev Yöneticisi

Django, HTML, CSS ve JavaScript kullanılarak geliştirilmiş modern ve güzel bir todo list web uygulaması.

## 🌟 Özellikler

### ✨ Temel Özellikler
- ➕ Yeni görev ekleme
- ✅ Görev tamamlama/geri alma
- ✏️ Görev düzenleme
- 🗑️ Görev silme
- 🧹 Tamamlanan görevleri toplu silme

### 🎯 Gelişmiş Özellikler
- 📊 Öncelik seviyeleri (Yüksek, Orta, Düşük)
- ⏰ Bitiş tarihi belirleme
- 🚨 Süresi geçen görevler için uyarı
- 🔍 Gerçek zamanlı arama
- 📱 Responsive tasarım
- 🎨 Modern ve güzel kullanıcı arayüzü

### 🎛️ Filtreleme ve Sıralama
- 📋 Tüm görevler
- ⏳ Bekleyen görevler
- ✅ Tamamlanan görevler
- ⚠️ Süresi geçen görevler
- 📅 Tarihe göre sıralama
- ⭐ Önceliğe göre sıralama
- 🕐 Bitiş tarihine göre sıralama

### 🎮 Kullanıcı Deneyimi
- ⚡ AJAX ile hızlı güncellemeler
- 🎊 Görev tamamlama animasyonları
- 💫 Smooth geçişler ve hover efektleri
- 🔔 Gerçek zamanlı bildirimler
- ⌨️ Klavye kısayolları (Ctrl+N, Ctrl+K)
- 📱 Mobil uyumlu tasarım

## 🚀 Kurulum

### Gereksinimler
- Python 3.8+
- Django 4.2+

### Adım 1: Projeyi İndirme
```bash
git clone <repository-url>
cd calculus
```

### Adım 2: Sanal Ortam Oluşturma
```bash
python -m venv todoapp_env
# Windows
todoapp_env\\Scripts\\activate
# Linux/Mac
source todoapp_env/bin/activate
```

### Adım 3: Bağımlılıkları Yükleme
```bash
pip install -r requirements.txt
```

### Adım 4: Veritabanı Kurulumu
```bash
python manage.py makemigrations
python manage.py migrate
```

### Adım 5: Admin Kullanıcısı Oluşturma (Opsiyonel)
```bash
python manage.py createsuperuser
```

### Adım 6: Sunucuyu Başlatma
```bash
python manage.py runserver
```

Uygulama `http://127.0.0.1:8000` adresinde çalışacaktır.

## 📁 Proje Yapısı

```
calculus/
├── todoapp/                 # Django proje ayarları
│   ├── __init__.py
│   ├── settings.py         # Uygulama ayarları
│   ├── urls.py            # Ana URL yapılandırması
│   ├── wsgi.py            # WSGI yapılandırması
│   └── asgi.py            # ASGI yapılandırması
├── todos/                  # Todo uygulaması
│   ├── __init__.py
│   ├── models.py          # Todo modeli
│   ├── views.py           # View fonksiyonları
│   ├── urls.py            # URL yapılandırması
│   ├── admin.py           # Admin panel ayarları
│   ├── apps.py            # Uygulama yapılandırması
│   └── tests.py           # Test dosyaları
├── templates/              # HTML şablonları
│   ├── base.html          # Ana şablon
│   └── todos/
│       └── todo_list.html # Todo liste şablonu
├── static/                 # Statik dosyalar
│   ├── css/
│   │   └── style.css      # Özel CSS stilleri
│   └── js/
│       └── main.js        # JavaScript dosyası
├── manage.py              # Django yönetim scripti
└── requirements.txt       # Python bağımlılıkları
```

## 🎨 Teknolojiler

### Backend
- **Django 4.2**: Web framework
- **SQLite**: Veritabanı
- **Python**: Programlama dili

### Frontend
- **HTML5**: Markup
- **CSS3**: Styling (Custom CSS + Bootstrap 5)
- **JavaScript (ES6+)**: Dinamik işlevsellik
- **Bootstrap 5**: UI framework
- **Font Awesome 6**: İkonlar
- **Google Fonts**: Tipografi (Poppins)

### Özellikler
- **AJAX**: Asenkron veri güncellemeleri
- **Responsive Design**: Mobil uyumlu tasarım
- **CSS Animations**: Smooth geçişler ve efektler
- **Local Storage**: Kullanıcı tercihlerini kaydetme

## 🎯 Kullanım

### Görev Ekleme
1. "Yeni Görev" butonuna tıklayın
2. Görev bilgilerini doldurun:
   - Başlık (zorunlu)
   - Açıklama (opsiyonel)
   - Öncelik seviyesi
   - Bitiş tarihi (opsiyonel)
3. "Kaydet" butonuna tıklayın

### Görev Yönetimi
- ✅ Görev tamamlamak için checkbox'ı işaretleyin
- ✏️ Düzenlemek için görev kartındaki menüden "Düzenle"yi seçin
- 🗑️ Silmek için görev kartındaki menüden "Sil"i seçin

### Filtreleme ve Arama
- Üst kısımdaki filtre butonlarını kullanın
- Arama kutusuna yazmaya başlayın (Ctrl+K ile hızlı erişim)
- Sıralama seçeneklerini kullanın

### Klavye Kısayolları
- `Ctrl + N`: Yeni görev ekleme
- `Ctrl + K`: Hızlı arama
- `ESC`: Modal pencerelerini kapatma

## 🧪 Test Etme

```bash
python manage.py test
```

## 🔧 Geliştirme

### Yeni Özellik Ekleme
1. `todos/models.py` - Model değişiklikleri
2. `todos/views.py` - İş mantığı
3. `templates/todos/` - UI güncellemeleri
4. `static/css/style.css` - Stil değişiklikleri
5. `static/js/main.js` - JavaScript işlevselliği

### Veritabanı Değişiklikleri
```bash
python manage.py makemigrations
python manage.py migrate
```

## 📱 Responsive Tasarım

Uygulama tüm cihazlarda mükemmel görünüm sağlar:
- 📱 Mobil (320px+)
- 📟 Tablet (768px+)  
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1200px+)

## 🎨 Tasarım Özellikleri

### Renk Paleti
- **Primary**: Gradient (Blue to Purple)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Danger**: Red (#ef4444)
- **Info**: Blue (#3b82f6)

### Animasyonlar
- Fade-in effects
- Smooth transitions
- Hover animations
- Completion celebrations
- Loading spinners

## 🚀 Performans Optimizasyonları

- AJAX kullanımı ile sayfa yenileme minimumu
- CSS ve JS dosyalarının optimize edilmesi
- Lazy loading özellikleri
- Efficient database queries
- Responsive image loading

## 📈 Gelecek Güncellemeler

- [ ] Kullanıcı hesapları ve authentication
- [ ] Görev kategorileri
- [ ] Takım çalışması özellikleri
- [ ] Mobile uygulama
- [ ] Dark mode
- [ ] Export/Import özellikleri
- [ ] Email bildirimleri
- [ ] Görev şablonları

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/AmazingFeature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add some AmazingFeature'`)
4. Branch'e push edin (`git push origin feature/AmazingFeature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 💡 İletişim

Herhangi bir sorunuz veya öneriniz için lütfen iletişime geçin.

---

**TodoApp** ile görevlerinizi organize edin ve verimliliğinizi artırın! 🚀
