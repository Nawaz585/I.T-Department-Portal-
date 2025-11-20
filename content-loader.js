// Content Loader
// Dynamically loads content from localStorage on all pages

(function() {
  'use strict';

  // Initialize PortalData if not already available
  if (typeof PortalData === 'undefined') {
    window.PortalData = {
      getAll: function() {
        const stored = localStorage.getItem('portalData');
        return stored ? JSON.parse(stored) : null;
      }
    };
  }

  function loadContent() {
    const data = PortalData.getAll();
    if (!data) return; // No data saved yet, use default HTML

    // Load home page content
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
      loadHomePage(data.home);
    }

    // Load faculty page content
    if (window.location.pathname.includes('faculty.html')) {
      loadFacultyPage(data.faculty);
    }

    // Load courses page content
    if (window.location.pathname.includes('course.html')) {
      loadCoursesPage(data.courses);
    }

    // Load gallery page content
    if (window.location.pathname.includes('gallery.html')) {
      loadGalleryPage(data.gallery);
    }

    // Load contact page content
    if (window.location.pathname.includes('contact')) {
      loadContactPage(data.contact);
    }

    // Load dashboard page content
    if (window.location.pathname.includes('linechart.html')) {
      loadDashboardPage(data.dashboard);
    }

    // Load footer on all pages
    loadFooter(data.footer);
  }

  // HOME PAGE LOADER
  function loadHomePage(home) {
    if (!home) return;

    // Hero section
    const heroEyebrow = document.querySelector('.kinetic-hero__eyebrow');
    if (heroEyebrow && home.hero?.eyebrow) {
      heroEyebrow.textContent = home.hero.eyebrow;
    }

    const heroTitle = document.querySelector('.kinetic-hero h1');
    if (heroTitle && home.hero?.title) {
      heroTitle.textContent = home.hero.title;
    }

    const heroSubtitle = document.querySelector('.kinetic-hero__subtitle');
    if (heroSubtitle && home.hero?.subtitle) {
      heroSubtitle.textContent = home.hero.subtitle;
    }

    // Update hero gallery if images exist
    if (home.hero?.gallery && Array.isArray(home.hero.gallery) && home.hero.gallery.length > 0) {
      if (typeof window.updateHeroGallery === 'function') {
        window.updateHeroGallery();
      } else if (typeof initializeHeroGallery === 'function') {
        initializeHeroGallery();
      }
    }

    // About section
    const aboutTitle = document.querySelector('#about h2');
    if (aboutTitle && home.about?.title) {
      aboutTitle.textContent = home.about.title;
    }

    const aboutContent = document.querySelector('#about p');
    if (aboutContent && home.about?.content) {
      aboutContent.textContent = home.about.content;
    }

    // Courses section
    if (home.courses && home.courses.length > 0) {
      const coursesContainer = document.querySelector('#courses .cards');
      if (coursesContainer) {
        coursesContainer.innerHTML = home.courses.map(course => `
          <div class="card">
            <img src="${course.image || ''}" alt="${course.title || ''}" onerror="this.style.display='none'">
            <h4>${course.title || ''}</h4>
            <p>${course.description || ''}</p>
          </div>
        `).join('');
      }
    }

    // Faculty preview section
    // if (home.faculty && home.faculty.length > 0) {
    //   const facultyContainer = document.querySelector('#faculty .cards');
    //   if (facultyContainer) {
    //     facultyContainer.innerHTML = home.faculty.map(member => `
    //       <div class="card">
    //         <img src="${member.image || ''}" alt="${member.name || ''}" onerror="this.style.display='none'">
    //         <h4>${member.name || ''}</h4>
    //         <p>${member.role || ''}</p>
    //       </div>
    //     `).join('');
    //   }
    // }
  }

  // FACULTY PAGE LOADER
  function loadFacultyPage(faculty) {
    if (!faculty || !Array.isArray(faculty)) return;

    const facultyGrid = document.querySelector('.faculty-grid');
    if (facultyGrid) {
      facultyGrid.innerHTML = faculty.map(member => `
        <div class="faculty-card">
          <img src="${member.image || ''}" alt="${member.name || ''}" onerror="this.style.display='none'">
          <h4>${member.name || ''}</h4>
          <span>${member.role || ''}</span>
          <p>${member.bio || ''}</p>
        </div>
      `).join('');
    }
  }

  // COURSES PAGE LOADER
  function loadCoursesPage(courses) {
    if (!courses || !courses.pdfUrl) return;

    const iframe = document.querySelector('iframe[src*="course code"]');
    if (iframe) {
      iframe.src = courses.pdfUrl;
    }
  }

  // GALLERY PAGE LOADER
  function loadGalleryPage(gallery) {
    if (!gallery) return;

    const galleryTitle = document.querySelector('#event-gallery h2');
    if (galleryTitle && gallery.title) {
      galleryTitle.textContent = gallery.title;
    }

    const galleryDesc = document.querySelector('#event-gallery p');
    if (galleryDesc && gallery.description) {
      galleryDesc.textContent = gallery.description;
    }

    if (gallery.images && gallery.images.length > 0) {
      const galleryGrid = document.querySelector('.gallery-grid');
      if (galleryGrid) {
        galleryGrid.innerHTML = gallery.images.map(imageUrl => `
          <img src="${imageUrl}" alt="Gallery Image" onerror="this.style.display='none'">
        `).join('');
      }
    }
  }

  // CONTACT PAGE LOADER
  function loadContactPage(contact) {
    if (!contact) return;

    // Update contact info in contact cards
    const phoneElements = document.querySelectorAll('.contact-card li');
    phoneElements.forEach(el => {
      if (el.textContent.includes('+92') && contact.phone) {
        el.innerHTML = `<i class="fa-solid fa-phone"></i> ${contact.phone}`;
      }
      if (el.textContent.includes('@') && contact.email) {
        el.innerHTML = `<i class="fa-solid fa-envelope"></i> ${contact.email}`;
      }
      if (el.textContent.includes('GC University') && contact.address) {
        el.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${contact.address}`;
      }
      if (el.textContent.includes('Mon') && contact.hours) {
        el.innerHTML = `<i class="fa-solid fa-clock"></i> ${contact.hours}`;
      }
    });

    // Update map
    if (contact.mapUrl) {
      const mapIframe = document.querySelector('.contact-map iframe');
      if (mapIframe) {
        mapIframe.src = contact.mapUrl;
      }
    }

    // Update footer contact info
    updateFooterContact(contact);
  }

  // DASHBOARD PAGE LOADER
  function loadDashboardPage(dashboard) {
    if (!dashboard) return;

    // Update summary boxes
    const totalClassesEl = document.querySelector('.summary-box:has(h3:contains("Total")) p');
    if (dashboard.totalClasses) {
      const totalBox = Array.from(document.querySelectorAll('.summary-box')).find(box => 
        box.querySelector('h3')?.textContent.includes('Total')
      );
      if (totalBox) {
        const p = totalBox.querySelector('p');
        if (p) p.textContent = dashboard.totalClasses;
      }
    }

    const attendedEl = document.querySelector('.summary-box:has(h3:contains("Attended")) p');
    if (dashboard.attended) {
      const attendedBox = Array.from(document.querySelectorAll('.summary-box')).find(box => 
        box.querySelector('h3')?.textContent.includes('Attended')
      );
      if (attendedBox) {
        const p = attendedBox.querySelector('p');
        if (p) p.textContent = dashboard.attended;
      }
    }

    // Calculate percentage
    if (dashboard.totalClasses && dashboard.attended) {
      const percentage = ((dashboard.attended / dashboard.totalClasses) * 100).toFixed(1);
      const percentBox = Array.from(document.querySelectorAll('.summary-box')).find(box => 
        box.querySelector('h3')?.textContent.includes('Percentage')
      );
      if (percentBox) {
        const p = percentBox.querySelector('p');
        if (p) p.textContent = percentage + '%';
      }
    }

    // Update subjects
    if (dashboard.subjects && dashboard.subjects.length > 0) {
      const subjectsContainer = document.querySelector('.subjects');
      if (subjectsContainer) {
        subjectsContainer.innerHTML = dashboard.subjects.map(subject => `
          <div class="subject-box" onclick="showDetails('${subject.name}', ${subject.attendance})">
            ${subject.name}
          </div>
        `).join('');
      }

      // Update chart if Chart.js is available
      if (typeof Chart !== 'undefined' && window.attendanceChart) {
        window.attendanceChart.data.labels = dashboard.subjects.map(s => s.name);
        window.attendanceChart.data.datasets[0].data = dashboard.subjects.map(s => s.attendance);
        window.attendanceChart.update();
      }
    }
  }

  // FOOTER LOADER
  function loadFooter(footer) {
    if (!footer) return;

    // Update about section
    const footerAbout = document.querySelectorAll('.footer-section p');
    footerAbout.forEach(p => {
      if (p.textContent.includes('Department of Information Technology') && footer.about) {
        p.innerHTML = footer.about.replace(/\n/g, '<br>');
      }
    });

    // Update copyright
    const copyright = document.querySelector('.footer-bottom p');
    if (copyright && footer.copyright) {
      copyright.textContent = footer.copyright;
    }

    // Update contact info in footer
    const footerContact = document.querySelectorAll('.footer-section p');
    footerContact.forEach(p => {
      if (p.textContent.includes('+92') && window.contactData?.phone) {
        const icon = p.querySelector('i');
        if (icon) p.innerHTML = icon.outerHTML + ' ' + window.contactData.phone;
      }
      if (p.textContent.includes('@') && window.contactData?.email) {
        const icon = p.querySelector('i');
        if (icon) p.innerHTML = icon.outerHTML + ' ' + window.contactData.email;
      }
    });
  }

  function updateFooterContact(contact) {
    window.contactData = contact;
    const footerSections = document.querySelectorAll('.footer-section');
    footerSections.forEach(section => {
      const heading = section.querySelector('h3');
      if (heading && heading.textContent.includes('Contact')) {
        const paragraphs = section.querySelectorAll('p');
        paragraphs.forEach(p => {
          if (p.textContent.includes('+92') && contact.phone) {
            const icon = p.querySelector('i');
            if (icon) {
              p.innerHTML = icon.outerHTML + ' ' + contact.phone;
            }
          }
          if (p.textContent.includes('@') && contact.email) {
            const icon = p.querySelector('i');
            if (icon) {
              p.innerHTML = icon.outerHTML + ' ' + contact.email;
            }
          }
        });
      }
    });
  }

  // Load content when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadContent);
  } else {
    loadContent();
  }
})();

