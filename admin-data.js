// Admin Data Management
// Stores and retrieves all portal content from localStorage

const PortalData = {
  // Initialize default data structure
  init: function() {
    if (!localStorage.getItem('portalData')) {
      const defaultData = {
        home: {
          hero: {
            eyebrow: "Gateway To Innovation",
            title: "Welcome to Department Portal",
            subtitle: "Empowering innovation, creativity, and the digital future at GC University Hyderabad.",
            bgImage: "assets/bg.jpg",
            gallery: [
              "assets/culture day 2024.jpg",
              "assets/culture day 24.jpg",
              "assets/Multi cultural day 2022.jpeg",
              "assets/Culture day 2022.jpeg",
              "assets/poster exhibition.jpeg",
              "assets/24 batch.jpg",
              "assets/I T 2022.jpeg",
              "assets/Teachers day.jpg",
              "assets/dept gate.png"
            ]
          },
          about: {
            title: "About Our Department",
            content: "The Department of Information Technology at GC University Hyderabad focuses on shaping future IT leaders through cutting-edge education, research, and innovation. Our mission is to blend technical knowledge with creativity to prepare students for tomorrow's digital world."
          },
          courses: [
            {
              title: "Web Technologies",
              description: "Learn to design and develop modern web applications.",
              image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500"
            },
            {
              title: "Artificial Intelligence",
              description: "Explore machine learning and intelligent systems.",
              image: "https://engineering.fb.com/wp-content/uploads/2016/12/grid-AI.jpg"
            },
            {
              title: "Database Systems",
              description: "Master data organization and management.",
              image: "https://miro.medium.com/v2/resize:fit:1400/1*szBsfY6lp8A0jb1zOvJ0mw.jpeg"
            }
          ],
          faculty: [
            {
              name: "Dr. Ali Khan",
              role: "Head of Department",
              image: ""
            },
            {
              name: "Ms. Sara Baloch",
              role: "Lecturer",
              image: ""
            },
            {
              name: "Mr. Bilal Shaikh",
              role: "Assistant Professor",
              image: ""
            }
          ]
        },
        faculty: [
          {
            name: "Prof. Dr. Naeem Ibupoto",
            role: "Lecturer",
            image: "assets/faculty/Sir Naeem Ibupoto.jpg",
            bio: "Leads the strategic vision of GC University Hyderabad while championing research-driven learning and community impact."
          },
          {
            name: "Dr. Fareeha Ashfaq",
            role: "Chairperson",
            image: "assets/faculty/Fareeha.jpg",
            bio: "Heads the Department of Information Technology with a focus on inclusive innovation, curriculum modernization, and student empowerment."
          },
          {
            name: "Ms. Komal",
            role: "Assistant Professor",
            image: "assets/faculty/Ma'am Koomal.jpg",
            bio: "Specializes in software engineering with interests in user experience design and project-based learning for undergraduates."
          },
          {
            name: "Ms. Bakhtawar",
            role: "Lecturer",
            image: "assets/faculty/miss bakhtawar.png",
            bio: "Encourages students to build strong foundations in programming paradigms and collaborative problem solving."
          },
          {
            name: "Sir Khalil Ahmed",
            role: "Assistant Professor",
            image: "assets/faculty/Sir Khalil.jpg",
            bio: "Brings a wealth of expertise in data science and analytics, mentoring final-year projects and research publications."
          },
          {
            name: "Sir Waseem",
            role: "Lecturer",
            image: "assets/faculty/Sir waseem.jpg",
            bio: "Passionate about network security and guiding students through hands-on labs and industry certifications."
          },
          {
            name: "Sir Allah Rakhyo",
            role: "Lecturer",
            image: "assets/faculty/Sir Allah Rakhyo .jpg",
            bio: "Advocates critical thinking and applied mathematics to solve complex real-world computing challenges."
          },
          {
            name: "Sir Iqrar Shah",
            role: "Lecturer",
            image: "assets/faculty/Iqrar shah.jpg",
            bio: "Guides programming bootcamps and hackathons, fostering a community of peer-to-peer learning."
          }
        ],
        courses: {
          pdfUrl: "assets/course code.pdf"
        },
        gallery: {
          title: "Highlights & Celebrations",
          description: "Every photograph is a story of collaboration, creative energy, and the unwavering spirit of our IT community.",
          images: [
            "assets/culture day 2024.jpg",
            "assets/Multi cultural day 2022.jpeg",
            "assets/Culture day 2022.jpeg",
            "assets/poster exhibition.jpeg",
            "assets/24 batch.jpg",
            "assets/I T 2022.jpeg",
            "assets/Teachers day.jpg",
            "assets/dept gate.png"
          ]
        },
        contact: {
          phone: "+92 304 3616914",
          email: "info@gcuh.edu.pk",
          address: "GC University Hyderabad, Sindh, Pakistan",
          hours: "Mon – Fri: 9:00 AM to 4:00 PM",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.682965221515!2d68.34675117538477!3d25.003430277850036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c708ec5d1b9b3%3A0x8caa7366090f963b!2sGovernment%20College%20University%20Hyderabad!5e0!3m2!1sen!2s!4v1731480000000!5m2!1sen!2s"
        },
        dashboard: {
          totalClasses: 180,
          attended: 160,
          subjects: [
            { name: "Web Technologies", attendance: 94 },
            { name: "Database Systems", attendance: 82 },
            { name: "Computer Networks", attendance: 88 },
            { name: "Operating System", attendance: 73 },
            { name: "Statistics", attendance: 95 },
            { name: "Discrete Structure", attendance: 75 }
          ]
        },
        footer: {
          about: "The Department of Information Technology at GC University Hyderabad empowers students to innovate, code, and create the future of tech.",
          copyright: "© 2025 Department of I.T | All rights are reserved"
        }
      };
      localStorage.setItem('portalData', JSON.stringify(defaultData));
    }
  },

  // Get all data
  getAll: function() {
    this.init();
    return JSON.parse(localStorage.getItem('portalData'));
  },

  // Save all data
  saveAll: function(data) {
    localStorage.setItem('portalData', JSON.stringify(data));
  },

  // Get specific page data
  getPage: function(page) {
    const data = this.getAll();
    return data[page] || null;
  },

  // Save specific page data
  savePage: function(page, pageData) {
    const data = this.getAll();
    data[page] = pageData;
    this.saveAll(data);
  },

  // Update specific section
  updateSection: function(page, section, sectionData) {
    const data = this.getAll();
    if (!data[page]) data[page] = {};
    data[page][section] = sectionData;
    this.saveAll(data);
  }
};

// Initialize on load
if (typeof window !== 'undefined') {
  PortalData.init();
}

