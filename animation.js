// تفعيل الوضع الداكن
document.getElementById('dark-mode-toggle').addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('dark-mode', isDark ? 'enabled' : 'disabled');
});

// تفعيل الوضع الداكن عند التحميل استنادًا إلى الإعدادات المحفوظة
if (localStorage.getItem('dark-mode') === 'enabled') {
  document.body.classList.add('dark-mode');
}

// تكبير الخط
document.getElementById('increase-font').addEventListener('click', function() {
  const currentFontSize = parseInt(getComputedStyle(document.body).fontSize);
  document.body.style.fontSize = (currentFontSize + 2) + 'px';
});

// تصغير الخط
document.getElementById('decrease-font').addEventListener('click', function() {
  const currentFontSize = parseInt(getComputedStyle(document.body).fontSize);
  document.body.style.fontSize = (currentFontSize - 2) + 'px';
});

// تخصيص المحتوى (يمكنك توسيع هذه الميزة لاحقًا)
document.getElementById('content-customize').addEventListener('click', function() {
  alert('إعدادات تخصيص المحتوى سيتم تطويرها لاحقاً.');
});

// وظيفة لإظهار وإخفاء قائمة الإعدادات عند النقر على الأيقونة
document.querySelector('.settings-icon').addEventListener('click', function() {
  this.classList.toggle('active');
});
