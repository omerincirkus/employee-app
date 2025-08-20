const tr = {
  brand: 'ING', employees: 'Çalışanlar', addNew: 'Yeni Ekle',
  employeeList: 'Çalışan Listesi',
  firstName: 'Ad', lastName: 'Soyad',
  dateOfEmployment: 'İşe Başlama', dateOfBirth: 'Doğum Tarihi',
  phone: 'Telefon', email: 'E-posta', department: 'Departman', position: 'Pozisyon',
  actions: 'İşlemler', search: 'Ara...', perPage: 'Sayfa',
  listView: 'Liste', tableView: 'Tablo', noData: 'Kayıt bulunamadı',
  areYouSure: 'Emin misiniz?', confirmDelete: (name) => `${name} kaydı silinecek`,
  proceed: 'Onayla', cancel: 'Vazgeç', save: 'Kaydet', edit: 'Düzenle', del: 'Sil',
  addEmployee: 'Yeni Çalışan', editEmployee: 'Çalışanı Düzenle',
};
const en = {
  brand: 'ING', employees: 'Employees', addNew: 'Add New',
  employeeList: 'Employee List',
  firstName: 'First Name', lastName: 'Last Name',
  dateOfEmployment: 'Date of  Employment', dateOfBirth: 'Date of Birth',
  phone: 'Phone', email: 'Email', department: 'Department', position: 'Position',
  actions: 'Actions', search: 'Search…', perPage: 'Per page',
  listView: 'List', tableView: 'Table', noData: 'No records found',
  areYouSure: 'Are you sure?', confirmDelete: (name) => `Selected Employee record of ${name} will be deleted`,
  proceed: 'Proceed', cancel: 'Cancel', save: 'Save', edit: 'Edit', del: 'Delete',
  addEmployee: 'Add Employee', editEmployee: 'Edit Employee',
};
const lang = {tr, en};

let current = (document.documentElement.getAttribute('lang') || 'tr')
  .toLowerCase().startsWith('tr') ? 'tr' : 'en';

const listeners = new Set();
const notify = () => listeners.forEach(cb => {
  try {
    cb(current);
  } catch {
  }
});

export function onLocaleChange(cb) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function t(key, ...args) {
  const d = lang[current] || lang.tr;
  const val = d[key];
  return typeof val === 'function' ? val(...args) : (val ?? key);
}

export function toggleLocale() {
  current = current === 'tr' ? 'en' : 'tr';
  document.documentElement.setAttribute('lang', current);
  notify();
}

export function getLocale() {
  return current;
}
