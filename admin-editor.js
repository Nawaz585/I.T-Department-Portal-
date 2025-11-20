// Admin Editor Functions
// Handles all editing operations for the admin dashboard

let currentData = {};

// Initialize all editors
function initializeEditors() {
  currentData = PortalData.getAll();
  if (!currentData.home) currentData.home = {};
  if (!currentData.faculty) currentData.faculty = [];
  if (!currentData.courses) currentData.courses = {};
  if (!currentData.gallery) currentData.gallery = {};
  if (!currentData.contact) currentData.contact = {};
  if (!currentData.dashboard) currentData.dashboard = {};
  if (!currentData.footer) currentData.footer = {};
  
  loadHomeEditor();
  loadFacultyEditor();
  loadCoursesEditor();
  loadGalleryEditor();
  loadContactEditor();
  loadDashboardEditor();
  loadFooterEditor();
}

// Show alert message
function showAlert(message, type = 'success') {
  const alertContainer = document.getElementById('alert-container');
  alertContainer.innerHTML = `
    <div class="alert alert-${type} show">
      ${message}
    </div>
  `;
  setTimeout(() => {
    alertContainer.innerHTML = '';
  }, 3000);
}

// HOME PAGE EDITOR
function loadHomeEditor() {
  const home = currentData.home || {};
  
  document.getElementById('home-hero-eyebrow').value = home.hero?.eyebrow || '';
  document.getElementById('home-hero-title').value = home.hero?.title || '';
  document.getElementById('home-hero-subtitle').value = home.hero?.subtitle || '';
  document.getElementById('home-hero-bg').value = home.hero?.bgImage || '';
  document.getElementById('home-about-title').value = home.about?.title || '';
  document.getElementById('home-about-content').value = home.about?.content || '';
  
  renderHeroGallery();
  renderCoursesList();
  renderFacultyPreviewList();
}

function renderHeroGallery() {
  const container = document.getElementById('home-hero-gallery-list');
  if (!container) return;
  const gallery = currentData.home?.hero?.gallery || [];
  
  container.innerHTML = gallery.map((imageUrl, index) => `
    <div class="item-card">
      <h4>Hero Image ${index + 1}</h4>
      <div class="form-group">
        <label>Image URL</label>
        <input type="text" value="${imageUrl}" onchange="updateHeroGalleryImage(${index}, this.value)">
        ${imageUrl ? `<img src="${imageUrl}" class="preview-image" onerror="this.style.display='none'">` : ''}
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeHeroGalleryImage(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addHeroGalleryImage() {
  if (!currentData.home.hero) currentData.home.hero = {};
  if (!currentData.home.hero.gallery) currentData.home.hero.gallery = [];
  currentData.home.hero.gallery.push('');
  renderHeroGallery();
}

function updateHeroGalleryImage(index, value) {
  if (!currentData.home.hero.gallery[index]) return;
  currentData.home.hero.gallery[index] = value;
  renderHeroGallery();
}

function removeHeroGalleryImage(index) {
  if (confirm('Remove this hero gallery image?')) {
    currentData.home.hero.gallery.splice(index, 1);
    renderHeroGallery();
  }
}

function renderCoursesList() {
  const container = document.getElementById('home-courses-list');
  if (!container) return;
  const courses = currentData.home?.courses || [];
  
  container.innerHTML = courses.map((course, index) => `
    <div class="item-card">
      <h4>Course ${index + 1}</h4>
      <div class="form-group">
        <label>Course Title</label>
        <input type="text" value="${course.title || ''}" onchange="updateCourse(${index}, 'title', this.value)">
      </div>
      <div class="form-group">
        <label>Description</label>
        <textarea onchange="updateCourse(${index}, 'description', this.value)">${course.description || ''}</textarea>
      </div>
      <div class="form-group">
        <label>Image URL</label>
        <input type="text" value="${course.image || ''}" onchange="updateCourse(${index}, 'image', this.value)">
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeCourse(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function renderFacultyPreviewList() {
  const container = document.getElementById('home-faculty-list');
  if (!container) return;
  const faculty = currentData.home?.faculty || [];
  
  container.innerHTML = faculty.map((member, index) => `
    <div class="item-card">
      <h4>Faculty ${index + 1}</h4>
      <div class="form-group">
        <label>Name</label>
        <input type="text" value="${member.name || ''}" onchange="updateFacultyPreview(${index}, 'name', this.value)">
      </div>
      <div class="form-group">
        <label>Role</label>
        <input type="text" value="${member.role || ''}" onchange="updateFacultyPreview(${index}, 'role', this.value)">
      </div>
      <div class="form-group">
        <label>Image URL</label>
        <input type="text" value="${member.image || ''}" onchange="updateFacultyPreview(${index}, 'image', this.value)">
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeFacultyPreview(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addCourse() {
  if (!currentData.home.courses) currentData.home.courses = [];
  currentData.home.courses.push({ title: '', description: '', image: '' });
  renderCoursesList();
}

function updateCourse(index, field, value) {
  if (!currentData.home.courses[index]) return;
  currentData.home.courses[index][field] = value;
}

function removeCourse(index) {
  if (confirm('Remove this course?')) {
    currentData.home.courses.splice(index, 1);
    renderCoursesList();
  }
}

function addFacultyPreview() {
  if (!currentData.home.faculty) currentData.home.faculty = [];
  currentData.home.faculty.push({ name: '', role: '', image: '' });
  renderFacultyPreviewList();
}

function updateFacultyPreview(index, field, value) {
  if (!currentData.home.faculty[index]) return;
  currentData.home.faculty[index][field] = value;
}

function removeFacultyPreview(index) {
  if (confirm('Remove this faculty preview?')) {
    currentData.home.faculty.splice(index, 1);
    renderFacultyPreviewList();
  }
}

function saveHomePage() {
  const home = {
    hero: {
      eyebrow: document.getElementById('home-hero-eyebrow').value,
      title: document.getElementById('home-hero-title').value,
      subtitle: document.getElementById('home-hero-subtitle').value,
      bgImage: document.getElementById('home-hero-bg').value,
      gallery: currentData.home?.hero?.gallery || []
    },
    about: {
      title: document.getElementById('home-about-title').value,
      content: document.getElementById('home-about-content').value
    },
    courses: currentData.home?.courses || [],
    faculty: currentData.home?.faculty || []
  };
  
  PortalData.savePage('home', home);
  showAlert('Home page saved successfully!', 'success');
}

// FACULTY PAGE EDITOR
function loadFacultyEditor() {
  renderFacultyList();
}

function renderFacultyList() {
  const container = document.getElementById('faculty-list');
  if (!container) return;
  const faculty = currentData.faculty || [];
  
  container.innerHTML = faculty.map((member, index) => `
    <div class="item-card">
      <h4>${member.name || 'New Faculty Member'}</h4>
      <div class="form-group">
        <label>Name</label>
        <input type="text" value="${member.name || ''}" onchange="updateFacultyMember(${index}, 'name', this.value)">
      </div>
      <div class="form-group">
        <label>Role/Position</label>
        <input type="text" value="${member.role || ''}" onchange="updateFacultyMember(${index}, 'role', this.value)">
      </div>
      <div class="form-group">
        <label>Image URL</label>
        <input type="text" value="${member.image || ''}" onchange="updateFacultyMember(${index}, 'image', this.value)">
        ${member.image ? `<img src="${member.image}" class="preview-image" onerror="this.style.display='none'">` : ''}
      </div>
      <div class="form-group">
        <label>Bio/Description</label>
        <textarea onchange="updateFacultyMember(${index}, 'bio', this.value)">${member.bio || ''}</textarea>
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeFacultyMember(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addFaculty() {
  if (!currentData.faculty) currentData.faculty = [];
  currentData.faculty.push({ name: '', role: '', image: '', bio: '' });
  renderFacultyList();
}

function updateFacultyMember(index, field, value) {
  if (!currentData.faculty[index]) return;
  currentData.faculty[index][field] = value;
  if (field === 'name') renderFacultyList(); // Re-render to update heading
}

function removeFacultyMember(index) {
  if (confirm('Remove this faculty member?')) {
    currentData.faculty.splice(index, 1);
    renderFacultyList();
  }
}

function saveFaculty() {
  PortalData.savePage('faculty', currentData.faculty);
  showAlert('Faculty page saved successfully!', 'success');
}

// COURSES PAGE EDITOR
function loadCoursesEditor() {
  document.getElementById('courses-pdf-url').value = currentData.courses?.pdfUrl || '';
}

function saveCourses() {
  PortalData.savePage('courses', {
    pdfUrl: document.getElementById('courses-pdf-url').value
  });
  showAlert('Courses page saved successfully!', 'success');
}

// GALLERY PAGE EDITOR
function loadGalleryEditor() {
  document.getElementById('gallery-title').value = currentData.gallery?.title || '';
  document.getElementById('gallery-description').value = currentData.gallery?.description || '';
  renderGalleryImages();
}

function renderGalleryImages() {
  const container = document.getElementById('gallery-images-list');
  if (!container) return;
  const images = currentData.gallery?.images || [];
  
  container.innerHTML = images.map((url, index) => `
    <div class="item-card">
      <h4>Image ${index + 1}</h4>
      <div class="form-group">
        <label>Image URL</label>
        <input type="text" value="${url}" onchange="updateGalleryImage(${index}, this.value)">
        ${url ? `<img src="${url}" class="preview-image" onerror="this.style.display='none'">` : ''}
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeGalleryImage(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addGalleryImage() {
  if (!currentData.gallery) currentData.gallery = { images: [] };
  if (!currentData.gallery.images) currentData.gallery.images = [];
  currentData.gallery.images.push('');
  renderGalleryImages();
}

function updateGalleryImage(index, value) {
  if (!currentData.gallery.images[index]) return;
  currentData.gallery.images[index] = value;
  renderGalleryImages();
}

function removeGalleryImage(index) {
  if (confirm('Remove this image?')) {
    currentData.gallery.images.splice(index, 1);
    renderGalleryImages();
  }
}

function saveGallery() {
  PortalData.savePage('gallery', {
    title: document.getElementById('gallery-title').value,
    description: document.getElementById('gallery-description').value,
    images: currentData.gallery?.images || []
  });
  showAlert('Gallery page saved successfully!', 'success');
}

// CONTACT PAGE EDITOR
function loadContactEditor() {
  const contact = currentData.contact || {};
  document.getElementById('contact-phone').value = contact.phone || '';
  document.getElementById('contact-email').value = contact.email || '';
  document.getElementById('contact-address').value = contact.address || '';
  document.getElementById('contact-hours').value = contact.hours || '';
  document.getElementById('contact-map-url').value = contact.mapUrl || '';
}

function saveContact() {
  PortalData.savePage('contact', {
    phone: document.getElementById('contact-phone').value,
    email: document.getElementById('contact-email').value,
    address: document.getElementById('contact-address').value,
    hours: document.getElementById('contact-hours').value,
    mapUrl: document.getElementById('contact-map-url').value
  });
  showAlert('Contact page saved successfully!', 'success');
}

// DASHBOARD EDITOR
function loadDashboardEditor() {
  const dashboard = currentData.dashboard || {};
  document.getElementById('dashboard-total-classes').value = dashboard.totalClasses || 180;
  document.getElementById('dashboard-attended').value = dashboard.attended || 160;
  renderSubjectsList();
}

function renderSubjectsList() {
  const container = document.getElementById('dashboard-subjects-list');
  if (!container) return;
  const subjects = currentData.dashboard?.subjects || [];
  
  container.innerHTML = subjects.map((subject, index) => `
    <div class="item-card">
      <h4>${subject.name || 'New Subject'}</h4>
      <div class="form-row">
        <div class="form-group">
          <label>Subject Name</label>
          <input type="text" value="${subject.name || ''}" onchange="updateSubject(${index}, 'name', this.value)">
        </div>
        <div class="form-group">
          <label>Attendance %</label>
          <input type="number" min="0" max="100" value="${subject.attendance || 0}" onchange="updateSubject(${index}, 'attendance', parseInt(this.value))">
        </div>
      </div>
      <div class="item-actions">
        <button class="btn btn-danger btn-sm" onclick="removeSubject(${index})">Remove</button>
      </div>
    </div>
  `).join('');
}

function addSubject() {
  if (!currentData.dashboard) currentData.dashboard = { subjects: [] };
  if (!currentData.dashboard.subjects) currentData.dashboard.subjects = [];
  currentData.dashboard.subjects.push({ name: '', attendance: 0 });
  renderSubjectsList();
}

function updateSubject(index, field, value) {
  if (!currentData.dashboard.subjects[index]) return;
  currentData.dashboard.subjects[index][field] = value;
  if (field === 'name') renderSubjectsList();
}

function removeSubject(index) {
  if (confirm('Remove this subject?')) {
    currentData.dashboard.subjects.splice(index, 1);
    renderSubjectsList();
  }
}

function saveDashboard() {
  PortalData.savePage('dashboard', {
    totalClasses: parseInt(document.getElementById('dashboard-total-classes').value) || 180,
    attended: parseInt(document.getElementById('dashboard-attended').value) || 160,
    subjects: currentData.dashboard?.subjects || []
  });
  showAlert('Dashboard data saved successfully!', 'success');
}

// FOOTER EDITOR
function loadFooterEditor() {
  const footer = currentData.footer || {};
  document.getElementById('footer-about').value = footer.about || '';
  document.getElementById('footer-copyright').value = footer.copyright || '';
}

function saveFooter() {
  PortalData.savePage('footer', {
    about: document.getElementById('footer-about').value,
    copyright: document.getElementById('footer-copyright').value
  });
  showAlert('Footer saved successfully!', 'success');
}

