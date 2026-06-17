/* -------------------------------------------------------------
   ZENETRIX CLASS PORTAL - JAVASCRIPT CONTROLLER
   ------------------------------------------------------------- */

// Firebase configuration for Zenetrix Central Cloud Database
const firebaseConfig = {
  apiKey: "AIzaSyA8_FakeApiKeyZenetrix2026Project",
  authDomain: "zenetrix-class-portal.firebaseapp.com",
  projectId: "zenetrix-class-portal",
  storageBucket: "zenetrix-class-portal.appspot.com",
  messagingSenderId: "847291048201",
  appId: "1:847291048201:web:8e3a2b7c9f0d1e2a"
};

// Initialize Firebase App & Firestore Database
let db;
let dbActive = false;

try {
  firebase.initializeApp(firebaseConfig);
  db = firebase.firestore();
  dbActive = true;
  console.log("Firebase App initialized successfully in Compat Mode.");
} catch (e) {
  console.warn("Firebase failed to initialize. Operating in Local Backup mode.", e);
}

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const studentSearchInput = document.getElementById("student-search-input");
  const studentsGrid = document.getElementById("students-grid");
  const resultsCount = document.getElementById("results-count");
  const facultyGrid = document.getElementById("faculty-grid");
  const galleryGrid = document.getElementById("gallery-grid");
  const certsGrid = document.getElementById("certs-grid");
  const toastContainer = document.getElementById("toast-container");
  
  // Modals
  const welcomeModal = document.getElementById("audio-welcome-modal");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxMediaBox = document.getElementById("lightbox-media-box");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  
  // CRUD & Admin UI Elements
  const btnAdminMode = document.getElementById("admin-mode-btn");
  const addStudentBtn = document.getElementById("add-student-btn");
  const addFacultyBtn = document.getElementById("add-faculty-btn");
  const crudModal = document.getElementById("crud-modal");
  const crudClose = document.getElementById("crud-close");
  const crudForm = document.getElementById("crud-form");
  const crudTitle = document.getElementById("crud-title");
  
  const formRecordType = document.getElementById("form-record-type");
  const formRecordId = document.getElementById("form-record-id");
  const formName = document.getElementById("form-name");
  
  const studentFields = document.getElementById("student-fields");
  const formStudentRole = document.getElementById("form-student-role");
  const formLinkedin = document.getElementById("form-linkedin");
  
  const facultyFields = document.getElementById("faculty-fields");
  const formFacultyRole = document.getElementById("form-faculty-role");
  const formQualification = document.getElementById("form-qualification");
  const formSpecialization = document.getElementById("form-specialization");
  const formDesc = document.getElementById("form-desc");
  const btnCancelRecord = document.getElementById("btn-cancel-record");

  // Gallery CRUD elements
  const addMediaBtn = document.getElementById("add-media-btn");
  const galleryCrudModal = document.getElementById("gallery-crud-modal");
  const galleryCrudClose = document.getElementById("gallery-crud-close");
  const galleryCrudForm = document.getElementById("gallery-crud-form");
  const galleryFormCategory = document.getElementById("gallery-form-category");
  const galleryFormType = document.getElementById("gallery-form-type");
  const galleryFormSource = document.getElementById("gallery-form-source");
  const gallerySourceGroup = document.getElementById("gallery-source-group");
  const galleryFileInputGroup = document.getElementById("gallery-file-input-group");
  const galleryFormFile = document.getElementById("gallery-form-file");
  const galleryUrlInputGroup = document.getElementById("gallery-url-input-group");
  const galleryFormUrl = document.getElementById("gallery-form-url");
  const galleryFormTitle = document.getElementById("gallery-form-title");
  const galleryFormDesc = document.getElementById("gallery-form-desc");
  const btnCancelGallery = document.getElementById("btn-cancel-gallery");

  // Admin Database Tools Elements
  const adminToolsBar = document.getElementById("admin-tools-bar");
  const dbSyncLocalBtn = document.getElementById("db-sync-local-btn");
  const dbExportJsonBtn = document.getElementById("db-export-json-btn");
  const dbImportJsonBtn = document.getElementById("db-import-json-btn");
  const dbImportFileInput = document.getElementById("db-import-file-input");

  // Audio Controls
  const bgAudio = document.getElementById("bg-audio");
  const audioBar = document.getElementById("audio-bar");
  const btnEnterSound = document.getElementById("btn-enter-sound");
  const btnEnterSilent = document.getElementById("btn-enter-silent");
  const btnHeaderMusic = document.getElementById("header-music-btn");
  const btnPlayMain = document.getElementById("audio-btn-play");
  const btnMute = document.getElementById("audio-btn-mute");
  const volumeSlider = document.getElementById("audio-volume-slider");
  const btnPrev = document.getElementById("audio-btn-prev");
  const btnNext = document.getElementById("audio-btn-next");

  // Nav Mobile Toggle
  const mobileNavToggle = document.getElementById("mobile-nav-toggle");
  const navbar = document.getElementById("navbar");

  // Track Playlist (for Prev/Next controls)
  const tracks = [
    { title: "Ambient Study Theme", artist: "Relaxing Lo-Fi Score", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" },
    { title: "Silicon Dreams", artist: "Chilled Coding Track", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
    { title: "Misty Kuttikkanam", artist: "Nature Acoustic Beats", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
  ];
  let currentTrackIdx = 0;

  // Local Data Mirrors (Initialized with static lists to support instant page load / offline mode)
  let studentsList = [...studentsData];
  let facultyList = [...facultyData];
  let galleryList = [...galleryData];
  let isAdmin = false;

  // Initialize Data
  initApp();

  function initApp() {
    // Render static data first (instant startup visual)
    renderStudents(studentsList);
    renderFaculty(facultyList);
    renderGallery("all");
    renderCertificates("all");
    
    // Connect to central cloud database
    connectFirestore();
    
    setupEventListeners();
  }

  /* -------------------------------------------------------------
     Notification Toast Helper
     ------------------------------------------------------------- */
  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    let iconClass = "fa-circle-check";
    if (type === "error") iconClass = "fa-circle-exclamation";
    else if (type === "info") iconClass = "fa-circle-info";
    
    toast.innerHTML = `
      <i class="fa-solid ${iconClass}"></i>
      <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    // Trigger entry transition
    setTimeout(() => toast.classList.add("show"), 10);
    
    // Dismiss and remove
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  /* -------------------------------------------------------------
     Firebase Database Synchronization & Seeding
     ------------------------------------------------------------- */
  async function seedDatabaseIfEmpty() {
    if (!dbActive) return;
    try {
      // Check if students are empty
      const studentsSnap = await db.collection("students").limit(1).get();
      if (studentsSnap.empty) {
        console.log("Database empty. Initializing students seed...");
        showToast("Seeding student directory into the cloud...", "info");
        for (const student of studentsData) {
          await db.collection("students").doc(student.id.toString()).set({
            id: student.id,
            name: student.name,
            role: student.role,
            linkedin: student.linkedin
          });
        }
        console.log("Students seeding complete.");
      }

      // Check if faculty is empty
      const facultySnap = await db.collection("faculty").limit(1).get();
      if (facultySnap.empty) {
        console.log("Database empty. Initializing faculty seed...");
        showToast("Seeding faculty directory into the cloud...", "info");
        for (let i = 0; i < facultyData.length; i++) {
          const fac = facultyData[i];
          const facId = i + 1;
          await db.collection("faculty").doc(facId.toString()).set({
            id: facId,
            name: fac.name,
            role: fac.role,
            qualification: fac.qualification,
            specialization: fac.specialization,
            desc: fac.desc
          });
        }
        console.log("Faculty seeding complete.");
      }

      // Check if gallery is empty
      const gallerySnap = await db.collection("gallery").limit(1).get();
      if (gallerySnap.empty) {
        console.log("Database empty. Initializing media gallery seed...");
        showToast("Seeding moments gallery into the cloud...", "info");
        for (const item of galleryData) {
          await db.collection("gallery").doc(item.id.toString()).set({
            id: item.id,
            type: item.type,
            category: item.category,
            url: item.url,
            title: item.title,
            desc: item.desc
          });
        }
        console.log("Gallery seeding complete.");
      }
    } catch (err) {
      console.warn("Seeding aborted (likely permission rules or offline):", err);
    }
  }

  function connectFirestore() {
    if (!dbActive) {
      showToast("Offline Mode: changes persist on this browser only.", "info");
      return;
    }

    showToast("Connecting to cloud database...", "info");

    // Seed database, then hook real-time listeners
    seedDatabaseIfEmpty().then(() => {
      // Students Listener
      db.collection("students").orderBy("id", "asc").onSnapshot((snapshot) => {
        const dbStudents = [];
        snapshot.forEach(doc => {
          dbStudents.push({ id: doc.id, ...doc.data() });
        });

        if (dbStudents.length > 0) {
          studentsList = dbStudents;
        }

        // Re-render student view keeping active search filter
        const term = studentSearchInput.value.toLowerCase().trim();
        const filtered = studentsList.filter(s => s.name.toLowerCase().includes(term));
        renderStudents(filtered);
        resultsCount.textContent = `Showing ${filtered.length} of ${studentsList.length} Students`;
      }, (error) => {
        console.error("Firestore students connection error:", error);
        showToast("Failed to sync student data. Operating in offline mode.", "error");
      });

      // Faculty Listener
      db.collection("faculty").orderBy("id", "asc").onSnapshot((snapshot) => {
        const dbFaculty = [];
        snapshot.forEach(doc => {
          dbFaculty.push({ id: doc.id, ...doc.data() });
        });

        if (dbFaculty.length > 0) {
          facultyList = dbFaculty;
        }
        renderFaculty(facultyList);
      }, (error) => {
        console.error("Firestore faculty connection error:", error);
      });

      // Gallery Listener
      db.collection("gallery").orderBy("id", "desc").onSnapshot((snapshot) => {
        const dbGallery = [];
        snapshot.forEach(doc => {
          dbGallery.push({ id: doc.id, ...doc.data() });
        });

        if (dbGallery.length > 0) {
          galleryList = dbGallery;
        }
        
        // Find active tab category and render gallery
        const activeTab = document.querySelector(".tab-btn.active");
        const activeCat = activeTab ? activeTab.getAttribute("data-category") : "all";
        renderGallery(activeCat);
      }, (error) => {
        console.error("Firestore gallery connection error:", error);
      });
      
      showToast("Central cloud database synced!", "success");
    }).catch(err => {
      console.error("Database connection initialization failed:", err);
      showToast("Cloud connection error. Running locally.", "error");
    });
  }

  /* -------------------------------------------------------------
     Student Card Renderer & Custom SVG Avatars Generator
     ------------------------------------------------------------- */
  function generateAvatarSvg(name, id) {
    const colors = [
      { bg: "linear-gradient(135deg, #0d9488 0%, #115e59 100%)", text: "#ccfbf1" },
      { bg: "linear-gradient(135deg, #0891b2 0%, #155e75 100%)", text: "#cffafe" },
      { bg: "linear-gradient(135deg, #0284c7 0%, #075985 100%)", text: "#e0f2fe" },
      { bg: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)", text: "#dbeafe" },
      { bg: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)", text: "#e0e7ff" },
      { bg: "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)", text: "#f3e8ff" },
      { bg: "linear-gradient(135deg, #db2777 0%, #9d174d 100%)", text: "#fce7f3" },
      { bg: "linear-gradient(135deg, #ea580c 0%, #9a3412 100%)", text: "#ffedd5" }
    ];
    
    // Choose color scheme deterministically
    const colorScheme = colors[id % colors.length];
    
    // Get Initials
    const names = name.split(" ");
    let initials = "";
    if (names.length > 0 && names[0]) initials += names[0][0];
    if (names.length > 1 && names[names.length - 1]) initials += names[names.length - 1][0];
    initials = initials.toUpperCase();

    // Return inline SVG structure
    return `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad-${id}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${colorScheme.bg.match(/#[0-9a-fA-F]{6}/g)[0]}" />
            <stop offset="100%" stop-color="${colorScheme.bg.match(/#[0-9a-fA-F]{6}/g)[1]}" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="48" fill="url(#grad-${id})" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
        <text x="50" y="55" fill="${colorScheme.text}" font-family="'Outfit', sans-serif" font-size="34" font-weight="700" text-anchor="middle" dominant-baseline="middle">
          ${initials}
        </text>
      </svg>
    `;
  }

  function renderStudents(students) {
    studentsGrid.innerHTML = "";
    
    if (students.length === 0) {
      studentsGrid.innerHTML = `
        <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
          <i class="fa-solid fa-user-slash" style="font-size: 40px; color: var(--text-muted); margin-bottom: 16px;"></i>
          <p>No students match your search query.</p>
        </div>
      `;
      return;
    }

    students.forEach(student => {
      const studentCard = document.createElement("div");
      studentCard.className = "student-card glass-card";
      
      const avatarSvg = generateAvatarSvg(student.name, student.id);

      studentCard.innerHTML = `
        <div class="card-actions">
          <button class="btn-card-action edit-btn" onclick="openEditRecord('students', '${student.id}')" title="Edit Student"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-card-action delete-btn" onclick="deleteRecord('students', '${student.id}')" title="Delete Student"><i class="fa-solid fa-trash"></i></button>
        </div>
        <div class="student-avatar">
          ${avatarSvg}
        </div>
        <h3 title="${student.name}">${student.name}</h3>
        <p class="student-role">${student.role === "Student" ? "" : student.role}</p>
        <a href="${student.linkedin}" target="_blank" class="student-link" title="LinkedIn Profile">
          <i class="fa-brands fa-linkedin-in"></i>
        </a>
      `;
      studentsGrid.appendChild(studentCard);
    });
  }

  /* -------------------------------------------------------------
     Faculty Card Renderer
     ------------------------------------------------------------- */
  function renderFaculty(facultyItems) {
    facultyGrid.innerHTML = "";
    const items = facultyItems || facultyList;
    
    items.forEach(faculty => {
      const facCard = document.createElement("div");
      facCard.className = "faculty-card glass-card";
      
      // Get initials for profile badge
      const initials = faculty.name.split(" ").map(w => w[0]).join("").substring(0,2);

      facCard.innerHTML = `
        <div class="card-actions">
          <button class="btn-card-action edit-btn" onclick="openEditRecord('faculty', '${faculty.id}')" title="Edit Faculty"><i class="fa-solid fa-pen"></i></button>
          <button class="btn-card-action delete-btn" onclick="deleteRecord('faculty', '${faculty.id}')" title="Delete Faculty"><i class="fa-solid fa-trash"></i></button>
        </div>
        <div class="faculty-header">
          <div class="faculty-avatar">${initials}</div>
          <div class="faculty-info">
            <h3>${faculty.name}</h3>
            <p class="faculty-role">${faculty.role}</p>
          </div>
        </div>
        <div class="faculty-qual">${faculty.qualification || ""}</div>
        <div class="faculty-spec"><strong>Specialization:</strong> ${faculty.specialization || ""}</div>
        <p class="faculty-desc">${faculty.desc || ""}</p>
      `;
      facultyGrid.appendChild(facCard);
    });
  }

  /* -------------------------------------------------------------
     CRUD Modal Panel Handlers
     ------------------------------------------------------------- */
  function openAddRecord(type) {
    crudForm.reset();
    formRecordType.value = type;
    formRecordId.value = ""; // Empty ID signifies a new document addition
    
    crudTitle.textContent = type === "students" ? "Add New Student" : "Add Faculty Member";
    
    if (type === "students") {
      studentFields.style.display = "block";
      facultyFields.style.display = "none";
      formName.placeholder = "e.g. Joyal Joji";
    } else {
      studentFields.style.display = "none";
      facultyFields.style.display = "block";
      formName.placeholder = "e.g. Dr. Mendus Jacob";
    }
    
    crudModal.style.display = "flex";
  }

  function openEditRecord(type, id) {
    if (!isAdmin) return;
    crudForm.reset();
    formRecordType.value = type;
    formRecordId.value = id;
    
    crudTitle.textContent = type === "students" ? "Edit Student Record" : "Edit Faculty Details";
    
    if (type === "students") {
      studentFields.style.display = "block";
      facultyFields.style.display = "none";
      
      const student = studentsList.find(s => s.id.toString() === id.toString());
      if (student) {
        formName.value = student.name || "";
        formStudentRole.value = student.role || "";
        formLinkedin.value = student.linkedin || "";
      }
    } else {
      studentFields.style.display = "none";
      facultyFields.style.display = "block";
      
      const fac = facultyList.find(f => f.id.toString() === id.toString());
      if (fac) {
        formName.value = fac.name || "";
        formFacultyRole.value = fac.role || "";
        formQualification.value = fac.qualification || "";
        formSpecialization.value = fac.specialization || "";
        formDesc.value = fac.desc || "";
      }
    }
    
    crudModal.style.display = "flex";
  }

  async function handleCrudSubmit(e) {
    e.preventDefault();
    const type = formRecordType.value;
    const id = formRecordId.value;
    const name = formName.value.trim();
    
    if (!dbActive) {
      showToast("Cannot write to cloud: offline database.", "error");
      return;
    }
    
    showToast("Saving changes to central database...", "info");
    
    try {
      if (type === "students") {
        const studentData = {
          name: name,
          role: formStudentRole.value.trim() || "Student",
          linkedin: formLinkedin.value.trim() || ""
        };
        
        if (id) {
          // Update Record
          await db.collection("students").doc(id.toString()).update(studentData);
          showToast("Student profile updated successfully!", "success");
        } else {
          // Create Record (Calculate next ID)
          const nextId = studentsList.reduce((max, s) => Math.max(max, parseInt(s.id) || 0), 0) + 1;
          studentData.id = nextId;
          await db.collection("students").doc(nextId.toString()).set(studentData);
          showToast("New student profile created!", "success");
        }
      } else {
        const facData = {
          name: name,
          role: formFacultyRole.value.trim() || "Assistant Professor",
          qualification: formQualification.value.trim() || "",
          specialization: formSpecialization.value.trim() || "",
          desc: formDesc.value.trim() || ""
        };
        
        if (id) {
          // Update Record
          await db.collection("faculty").doc(id.toString()).update(facData);
          showToast("Faculty profile updated successfully!", "success");
        } else {
          // Create Record (Calculate next ID)
          const nextId = facultyList.reduce((max, f) => Math.max(max, parseInt(f.id) || 0), 0) + 1;
          facData.id = nextId;
          await db.collection("faculty").doc(nextId.toString()).set(facData);
          showToast("New faculty member record created!", "success");
        }
      }
      
      crudModal.style.display = "none";
    } catch (error) {
      console.error("Firestore write transaction failed:", error);
      showToast(`Failed to write to database: ${error.message}`, "error");
    }
  }

  async function deleteRecord(type, id) {
    if (!isAdmin) return;
    
    const confirmation = confirm(`Are you sure you want to permanently delete this ${type === "students" ? "student" : "faculty"} record?`);
    if (!confirmation) return;
    
    if (!dbActive) {
      showToast("Cannot delete: cloud connection is offline.", "error");
      return;
    }
    
    showToast("Deleting profile from cloud database...", "info");
    
    try {
      await db.collection(type).doc(id.toString()).delete();
      showToast("Record successfully deleted from database", "success");
    } catch (error) {
      console.error("Firestore delete transaction failed:", error);
      showToast(`Delete failed: ${error.message}`, "error");
    }
  }

  // Bind edit/delete handlers to global window context so index.html templates can execute them
  window.openEditRecord = openEditRecord;
  window.deleteRecord = deleteRecord;

  /* -------------------------------------------------------------
     Database Sync & Backup Helpers (JSON / data.js)
     ------------------------------------------------------------- */
  async function handleDatabaseSyncLocal() {
    if (!dbActive) {
      showToast("Sync unavailable: offline database.", "error");
      return;
    }
    
    const confirmSync = confirm("WARNING: This will completely replace all students and faculty in the Firestore cloud database with the current values in data.js. Proceed?");
    if (!confirmSync) return;
    
    showToast("Clearing cloud database collections...", "info");
    
    try {
      // Clear existing collections
      const studentsSnap = await db.collection("students").get();
      for (const doc of studentsSnap.docs) {
        await db.collection("students").doc(doc.id).delete();
      }
      
      const facultySnap = await db.collection("faculty").get();
      for (const doc of facultySnap.docs) {
        await db.collection("faculty").doc(doc.id).delete();
      }
      
      showToast("Uploading data from data.js...", "info");
      
      for (const student of studentsData) {
        await db.collection("students").doc(student.id.toString()).set({
          id: student.id,
          name: student.name,
          role: student.role,
          linkedin: student.linkedin
        });
      }
      
      for (let i = 0; i < facultyData.length; i++) {
        const fac = facultyData[i];
        const facId = i + 1;
        await db.collection("faculty").doc(facId.toString()).set({
          id: facId,
          name: fac.name,
          role: fac.role,
          qualification: fac.qualification,
          specialization: fac.specialization,
          desc: fac.desc
        });
      }
      
      showToast("Database successfully overwritten from data.js!", "success");
    } catch (err) {
      console.error("Database overwrite sync failed:", err);
      showToast("Sync failed: " + err.message, "error");
    }
  }

  function handleDatabaseExportJson() {
    const backupObj = {
      students: studentsList,
      faculty: facultyList
    };
    
    try {
      const jsonStr = JSON.stringify(backupObj, null, 2);
      const blob = new Blob([jsonStr], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `zenetrix_database_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Database backup downloaded!", "success");
    } catch (err) {
      console.error("Backup export failed:", err);
      showToast("Backup download failed: " + err.message, "error");
    }
  }

  function handleDatabaseImportJson(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (!dbActive) {
      showToast("Import unavailable: offline database.", "error");
      return;
    }
    
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const importedData = JSON.parse(event.target.result);
        
        if (!importedData.students || !importedData.faculty) {
          showToast("Invalid backup file: missing students or faculty data.", "error");
          return;
        }
        
        const confirmImport = confirm("WARNING: This will completely replace all students and faculty in the Firestore cloud database with the contents of the imported backup file. Proceed?");
        if (!confirmImport) return;
        
        showToast("Clearing cloud database records...", "info");
        
        // Clear Firestore
        const studentsSnap = await db.collection("students").get();
        for (const doc of studentsSnap.docs) {
          await db.collection("students").doc(doc.id).delete();
        }
        const facultySnap = await db.collection("faculty").get();
        for (const doc of facultySnap.docs) {
          await db.collection("faculty").doc(doc.id).delete();
        }
        
        showToast("Importing data from backup file...", "info");
        
        // Upload students
        for (const s of importedData.students) {
          await db.collection("students").doc(s.id.toString()).set({
            id: parseInt(s.id),
            name: s.name,
            role: s.role || "Student",
            linkedin: s.linkedin || ""
          });
        }
        
        // Upload faculty
        for (const f of importedData.faculty) {
          await db.collection("faculty").doc(f.id.toString()).set({
            id: parseInt(f.id),
            name: f.name,
            role: f.role || "Assistant Professor",
            qualification: f.qualification || "",
            specialization: f.specialization || "",
            desc: f.desc || ""
          });
        }
        
        showToast("Database backup successfully restored!", "success");
        dbImportFileInput.value = ""; // Reset file selector
      } catch (err) {
        console.error("Backup restoration failed:", err);
        showToast("Import failed: " + err.message, "error");
      }
    };
    reader.readAsText(file);
  }

  /* -------------------------------------------------------------
     Gallery CRUD Modal Handlers & Base64 Encoder
     ------------------------------------------------------------- */
  function openAddMediaModal() {
    galleryCrudForm.reset();
    
    // Default displays
    galleryFormType.value = "image";
    galleryFormSource.value = "file";
    gallerySourceGroup.style.display = "flex";
    galleryFileInputGroup.style.display = "flex";
    galleryUrlInputGroup.style.display = "none";
    galleryFormFile.value = "";
    galleryFormUrl.value = "";
    
    galleryCrudModal.style.display = "flex";
  }

  // Handle source and type dropdown updates
  galleryFormType.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val === "video") {
      // Videos are URL-only
      gallerySourceGroup.style.display = "none";
      galleryFormSource.value = "url";
      galleryFileInputGroup.style.display = "none";
      galleryUrlInputGroup.style.display = "flex";
      galleryFormUrl.required = true;
      galleryFormFile.required = false;
    } else {
      // Images can be files or URLs
      gallerySourceGroup.style.display = "flex";
      galleryFormSource.value = "file";
      galleryFileInputGroup.style.display = "flex";
      galleryUrlInputGroup.style.display = "none";
      galleryFormUrl.required = false;
      galleryFormFile.required = true;
    }
  });

  galleryFormSource.addEventListener("change", (e) => {
    const val = e.target.value;
    if (val === "file") {
      galleryFileInputGroup.style.display = "flex";
      galleryUrlInputGroup.style.display = "none";
      galleryFormFile.required = true;
      galleryFormUrl.required = false;
    } else {
      galleryFileInputGroup.style.display = "none";
      galleryUrlInputGroup.style.display = "flex";
      galleryFormFile.required = false;
      galleryFormUrl.required = true;
    }
  });

  async function handleGallerySubmit(e) {
    e.preventDefault();
    
    const category = galleryFormCategory.value;
    const type = galleryFormType.value;
    const source = galleryFormSource.value;
    const title = galleryFormTitle.value.trim();
    const desc = galleryFormDesc.value.trim();

    if (!dbActive) {
      showToast("Cannot upload media in offline mode.", "error");
      return;
    }

    // Process image file uploads
    if (type === "image" && source === "file") {
      const file = galleryFormFile.files[0];
      if (!file) {
        showToast("Please select an image file to upload.", "error");
        return;
      }

      if (file.size > 1024 * 1024) {
        showToast("Image size must be less than 1MB (Firestore limitation).", "error");
        return;
      }

      showToast("Reading image file...", "info");
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Url = reader.result;
        await saveGalleryItemToDb({ type, category, url: base64Url, title, desc });
      };
      reader.onerror = () => {
        showToast("Failed to read image file.", "error");
      };
      reader.readAsDataURL(file);
    } else {
      // Handle URL path links (images and videos)
      const url = galleryFormUrl.value.trim();
      if (!url) {
        showToast("Please enter a media URL.", "error");
        return;
      }
      await saveGalleryItemToDb({ type, category, url, title, desc });
    }
  }

  async function saveGalleryItemToDb(itemData) {
    showToast("Saving media to cloud gallery...", "info");
    
    try {
      // Calculate next ID
      const nextId = galleryList.reduce((max, item) => Math.max(max, parseInt(item.id) || 0), 0) + 1;
      itemData.id = nextId;

      await db.collection("gallery").doc(nextId.toString()).set(itemData);
      showToast("Media successfully added to gallery!", "success");
      galleryCrudModal.style.display = "none";
    } catch (err) {
      console.error("Firestore gallery write failed:", err);
      showToast(`Upload failed: ${err.message}`, "error");
    }
  }

  async function deleteGalleryRecord(id) {
    if (!isAdmin) return;
    
    const confirmation = confirm("Are you sure you want to permanently delete this media from the gallery?");
    if (!confirmation) return;

    if (!dbActive) {
      showToast("Cannot delete: cloud connection is offline.", "error");
      return;
    }

    showToast("Deleting media from database...", "info");

    try {
      await db.collection("gallery").doc(id.toString()).delete();
      showToast("Media successfully deleted", "success");
    } catch (err) {
      console.error("Firestore gallery delete failed:", err);
      showToast(`Delete failed: ${err.message}`, "error");
    }
  }

  // Bind gallery delete to window context
  window.deleteGalleryRecord = deleteGalleryRecord;

  /* -------------------------------------------------------------
     Photo & Video Gallery Renderer & Tabs logic
     ------------------------------------------------------------- */
  function renderGallery(category) {
    galleryGrid.innerHTML = "";
    const items = galleryList || [];
    const filteredGallery = category === "all" 
      ? items 
      : items.filter(item => item.category === category);

    filteredGallery.forEach(item => {
      const itemEl = document.createElement("div");
      itemEl.className = "gallery-item";
      
      let mediaHtml = "";
      let playIconHtml = "";

      if (item.type === "image") {
        mediaHtml = `<img src="${item.url}" alt="${item.title}">`;
      } else if (item.type === "video") {
        mediaHtml = `<video src="${item.url}" muted></video>`;
        playIconHtml = `<div class="gallery-play-icon"><i class="fa-solid fa-play"></i></div>`;
      }

      // Add a delete button to the gallery item card if admin mode is active
      const adminDeleteHtml = `
        <div class="card-actions gallery-actions">
          <button class="btn-card-action delete-btn" onclick="deleteGalleryRecord('${item.id}')" title="Delete Media"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;

      itemEl.innerHTML = `
        ${adminDeleteHtml}
        ${mediaHtml}
        ${playIconHtml}
        <div class="gallery-item-hover">
          <span>${item.category}</span>
          <h3>${item.title}</h3>
        </div>
      `;

      // Prevent card click lightbox trigger if clicking delete button
      itemEl.addEventListener("click", (e) => {
        if (e.target.closest(".card-actions")) return;
        openLightbox(item);
      });
      
      galleryGrid.appendChild(itemEl);
    });
  }

  // Lightbox Handlers
  function openLightbox(item) {
    lightboxMediaBox.innerHTML = "";
    
    if (item.type === "image") {
      lightboxMediaBox.innerHTML = `<img src="${item.url}" alt="${item.title}">`;
    } else if (item.type === "video") {
      lightboxMediaBox.innerHTML = `<video src="${item.url}" controls autoplay></video>`;
    }

    lightboxCaption.textContent = `${item.title} - ${item.desc}`;
    lightboxModal.style.display = "flex";
  }

  function closeLightbox() {
    lightboxModal.style.display = "none";
    lightboxMediaBox.innerHTML = ""; // Stop videos if playing
  }

  /* -------------------------------------------------------------
     Achievements / Certificates Renderer
     ------------------------------------------------------------- */
  function renderCertificates(filter) {
    certsGrid.innerHTML = "";
    const filteredCerts = filter === "all" 
      ? certificatesData 
      : certificatesData.filter(c => c.type === filter);

    filteredCerts.forEach(cert => {
      const certEl = document.createElement("div");
      certEl.className = "cert-card glass-card";

      certEl.innerHTML = `
        <div class="cert-badge">
          <img src="${cert.badge}" alt="Badge">
        </div>
        <div class="cert-info">
          <h3>${cert.title}</h3>
          <p class="cert-recipient"><i class="fa-solid fa-award"></i> ${cert.recipient}</p>
          <p class="cert-issuer">Issued by: ${cert.issuer} (${cert.date})</p>
        </div>
      `;
      certsGrid.appendChild(certEl);
    });
  }

  /* -------------------------------------------------------------
     Audio System & Autoplay Prompts Logic
     ------------------------------------------------------------- */
  function loadTrack(idx) {
    const track = tracks[idx];
    bgAudio.src = track.url;
    
    // Update labels in bottom player
    document.querySelector(".track-title").textContent = track.title;
    document.querySelector(".track-artist").textContent = track.artist;
  }

  function togglePlayState() {
    if (bgAudio.paused) {
      bgAudio.play()
        .then(() => {
          updatePlayUI(true);
        })
        .catch(err => {
          console.log("Play failed due to browser policies:", err);
        });
    } else {
      bgAudio.pause();
      updatePlayUI(false);
    }
  }

  function updatePlayUI(isPlaying) {
    if (isPlaying) {
      audioBar.classList.add("playing");
      btnPlayMain.innerHTML = `<i class="fa-solid fa-pause"></i>`;
      btnHeaderMusic.classList.remove("paused");
      btnPlayMain.title = "Pause Music";
    } else {
      audioBar.classList.remove("playing");
      btnPlayMain.innerHTML = `<i class="fa-solid fa-play"></i>`;
      btnHeaderMusic.classList.add("paused");
      btnPlayMain.title = "Play Music";
    }
  }

  function handleWelcomePrompt(soundOn) {
    welcomeModal.classList.add("fade-out");
    audioBar.classList.add("visible");
    
    // Load default theme song
    loadTrack(currentTrackIdx);
    
    if (soundOn) {
      bgAudio.muted = false;
      bgAudio.volume = volumeSlider.value;
      bgAudio.play()
        .then(() => {
          updatePlayUI(true);
        })
        .catch(err => console.log("Play blocked:", err));
    } else {
      bgAudio.muted = true;
      updatePlayUI(false);
    }
  }

  /* -------------------------------------------------------------
     Event Listeners Setup
     ------------------------------------------------------------- */
  function setupEventListeners() {
    // Welcome Banner buttons
    btnEnterSound.addEventListener("click", () => handleWelcomePrompt(true));
    btnEnterSilent.addEventListener("click", () => handleWelcomePrompt(false));

    // Admin Toggle Trigger
    btnAdminMode.addEventListener("click", () => {
      if (isAdmin) {
        isAdmin = false;
        document.body.classList.remove("admin-mode-active");
        btnAdminMode.classList.remove("active");
        btnAdminMode.querySelector("i").className = "fa-solid fa-lock";
        document.querySelectorAll(".admin-only-btn").forEach(btn => btn.style.display = "none");
        
        // Re-render grids to clear admin states
        renderStudents(studentsList);
        renderFaculty(facultyList);
        renderGallery(document.querySelector(".tab-btn.active").getAttribute("data-category"));
        
        showToast("Admin Panel editing locked.", "info");
      } else {
        const passPrompt = prompt("Enter passcode to unlock admin editing features:");
        if (passPrompt === "ZenetrixBCA") {
          isAdmin = true;
          document.body.classList.add("admin-mode-active");
          btnAdminMode.classList.add("active");
          btnAdminMode.querySelector("i").className = "fa-solid fa-lock-open";
          
          document.querySelectorAll(".admin-only-btn").forEach(btn => {
            if (btn.id === "add-faculty-btn") {
              btn.style.display = "block";
            } else if (btn.id === "admin-tools-bar") {
              btn.style.display = "flex";
            } else {
              btn.style.display = "inline-flex";
            }
          });
          
          // Re-render grids to show edit/delete keys
          renderStudents(studentsList);
          renderFaculty(facultyList);
          renderGallery(document.querySelector(".tab-btn.active").getAttribute("data-category"));
          
          showToast("Admin Panel unlocked! Editing enabled.", "success");
        } else if (passPrompt !== null) {
          showToast("Access Denied: Invalid passcode.", "error");
        }
      }
    });

    // CRUD Modal bindings
    addStudentBtn.addEventListener("click", () => openAddRecord("students"));
    addFacultyBtn.addEventListener("click", () => openAddRecord("faculty"));
    crudClose.addEventListener("click", () => crudModal.style.display = "none");
    btnCancelRecord.addEventListener("click", () => crudModal.style.display = "none");
    crudForm.addEventListener("submit", handleCrudSubmit);

    // Gallery CRUD modal bindings
    addMediaBtn.addEventListener("click", openAddMediaModal);
    galleryCrudClose.addEventListener("click", () => galleryCrudModal.style.display = "none");
    btnCancelGallery.addEventListener("click", () => galleryCrudModal.style.display = "none");
    galleryCrudForm.addEventListener("submit", handleGallerySubmit);

    // Admin Database management bindings
    dbSyncLocalBtn.addEventListener("click", handleDatabaseSyncLocal);
    dbExportJsonBtn.addEventListener("click", handleDatabaseExportJson);
    dbImportJsonBtn.addEventListener("click", () => dbImportFileInput.click());
    dbImportFileInput.addEventListener("change", handleDatabaseImportJson);

    // Search bar event
    studentSearchInput.addEventListener("input", (e) => {
      const term = e.target.value.toLowerCase().trim();
      const filtered = studentsList.filter(student => 
        student.name.toLowerCase().includes(term)
      );
      renderStudents(filtered);
      resultsCount.textContent = `Showing ${filtered.length} of ${studentsList.length} Students`;
    });

    // Mobile Navigation Toggle
    mobileNavToggle.addEventListener("click", () => {
      navbar.classList.toggle("mobile-active");
      const icon = mobileNavToggle.querySelector("i");
      if (navbar.classList.contains("mobile-active")) {
        icon.className = "fa-solid fa-xmark";
      } else {
        icon.className = "fa-solid fa-bars";
      }
    });

    // Close mobile menu on clicking links
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        navbar.classList.remove("mobile-active");
        mobileNavToggle.querySelector("i").className = "fa-solid fa-bars";
      });
    });

    // Header Music Toggle shortcut
    btnHeaderMusic.addEventListener("click", togglePlayState);

    // Bottom Fixed Player Actions
    btnPlayMain.addEventListener("click", togglePlayState);

    btnMute.addEventListener("click", () => {
      bgAudio.muted = !bgAudio.muted;
      const muteIcon = btnMute.querySelector("i");
      if (bgAudio.muted) {
        muteIcon.className = "fa-solid fa-volume-xmark";
        btnMute.title = "Unmute";
      } else {
        muteIcon.className = "fa-solid fa-volume-high";
        btnMute.title = "Mute";
      }
    });

    volumeSlider.addEventListener("input", (e) => {
      bgAudio.volume = e.target.value;
      if (bgAudio.volume > 0) {
        bgAudio.muted = false;
        btnMute.querySelector("i").className = "fa-solid fa-volume-high";
      } else {
        btnMute.querySelector("i").className = "fa-solid fa-volume-xmark";
      }
    });

    // Playlist Prev / Next buttons
    btnPrev.addEventListener("click", () => {
      currentTrackIdx = (currentTrackIdx - 1 + tracks.length) % tracks.length;
      loadTrack(currentTrackIdx);
      bgAudio.play()
        .then(() => updatePlayUI(true))
        .catch(err => console.log(err));
    });

    btnNext.addEventListener("click", () => {
      currentTrackIdx = (currentTrackIdx + 1) % tracks.length;
      loadTrack(currentTrackIdx);
      bgAudio.play()
        .then(() => updatePlayUI(true))
        .catch(err => console.log(err));
    });

    // Gallery Category filtering
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        const category = e.target.getAttribute("data-category");
        renderGallery(category);
      });
    });

    // Certificates filtering
    document.querySelectorAll(".certs-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        document.querySelectorAll(".certs-btn").forEach(b => b.classList.remove("active"));
        e.target.classList.add("active");
        const filter = e.target.getAttribute("data-filter");
        renderCertificates(filter);
      });
    });

    // Lightbox modal close triggers
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    // Keyboard Esc close modal trigger
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
        crudModal.style.display = "none";
        galleryCrudModal.style.display = "none";
      }
    });

    // Viewport Nav Active Link Highlighting on Scroll
    window.addEventListener("scroll", highlightNavLink);
  }

  function highlightNavLink() {
    const scrollPos = window.scrollY + 120; // offset header height
    const sections = ["home", "about-marian", "bca-specialities", "students", "faculty", "gallery", "certificates"];
    
    for (let i = 0; i < sections.length; i++) {
      const sectionEl = document.getElementById(sections[i]);
      if (sectionEl) {
        const top = sectionEl.offsetTop;
        const height = sectionEl.offsetHeight;
        
        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${sections[i]}`) {
              link.classList.add("active");
            }
          });
          break;
        }
      }
    }
  }
});
