// Multi-language Support for AI Smart School
// This implements i18n (internationalization) functionality

// Available languages
const LANGUAGES = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  hi: 'हिन्दी'
};

// Translation strings
const translations = {
  en: {
    nav: {
      home: 'Home',
      operations: 'Operations',
      reports: 'Reports',
      dashboard: 'Dashboard',
      assignments: 'Assignments',
      chat: 'Chat',
      pricing: 'Pricing',
      about: 'About'
    },
    home: {
      heroTitle: 'AI Smart School Management',
      heroSubtitle: 'Empowering education through AI-powered school management solutions',
      getStarted: 'Get Started',
      learnMore: 'Learn More',
      syllabusTitle: 'AI Course Syllabus',
      operationsTitle: 'School Operations',
      studentsManagement: 'Students Management',
      facultyManagement: 'Faculty Management',
      performanceTracking: 'Performance Tracking'
    },
    dashboard: {
      title: 'Real-Time Dashboard',
      subtitle: 'Live analytics and insights',
      totalStudents: 'Total Students',
      facultyMembers: 'Faculty Members',
      avgPerformance: 'Average Performance',
      monthlyRevenue: 'Monthly Revenue',
      attendanceRate: 'Attendance Rate',
      activeMessages: 'Active Messages',
      recentActivity: 'Recent Activity',
      quickActions: 'Quick Actions',
      generateQR: 'Generate QR Code',
      generateCert: 'Generate Certificate',
      sendNotification: 'Send Notification',
      liveChat: 'Live Chat Support'
    },
    assignments: {
      title: 'Assignment Submission System',
      subtitle: 'Manage and submit assignments with ease',
      allGrades: 'All Grades',
      allSubjects: 'All Subjects',
      allStatus: 'All Status',
      createAssignment: 'Create Assignment',
      submitAssignment: 'Submit Assignment',
      viewSubmission: 'View Submission',
      viewGrade: 'View Grade',
      viewDetails: 'View Details',
      pending: 'Pending',
      submitted: 'Submitted',
      graded: 'Graded',
      overdue: 'Overdue'
    },
    chat: {
      title: 'Live Chat Support',
      messages: 'Messages',
      online: 'Online',
      offline: 'Offline',
      typeMessage: 'Type your message...'
    },
    twofa: {
      title: 'Two-Factor Authentication',
      subtitle: 'Protect your account with an extra layer of security',
      status: '2FA Status',
      enabled: 'Enabled',
      disabled: 'Disabled',
      enable: 'Enable 2FA',
      disable: 'Disable 2FA',
      manage: 'Manage 2FA'
    },
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      download: 'Download',
      upload: 'Upload',
      search: 'Search',
      filter: 'Filter',
      export: 'Export',
      loading: 'Loading...',
      success: 'Success',
      error: 'Error',
      warning: 'Warning'
    },
    footer: {
      description: 'Empowering education through AI-powered school management solutions.',
      quickLinks: 'Quick Links',
      legal: 'Legal',
      privacyPolicy: 'Privacy Policy',
      cookiePolicy: 'Cookie Policy',
      copyright: '© 2025 AI Smart School. All rights reserved.'
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      operations: 'Operaciones',
      reports: 'Informes',
      dashboard: 'Panel',
      assignments: 'Tareas',
      chat: 'Chat',
      pricing: 'Precios',
      about: 'Acerca de'
    },
    home: {
      heroTitle: 'Gestión Escolar Inteligente con IA',
      heroSubtitle: 'Potenciando la educación con soluciones de gestión escolar basadas en IA',
      getStarted: 'Comenzar',
      learnMore: 'Saber Más',
      syllabusTitle: 'Plan de Estudios de IA',
      operationsTitle: 'Operaciones Escolares',
      studentsManagement: 'Gestión de Estudiantes',
      facultyManagement: 'Gestión de Facultad',
      performanceTracking: 'Seguimiento de Rendimiento'
    },
    dashboard: {
      title: 'Panel en Tiempo Real',
      subtitle: 'Análisis e información en vivo',
      totalStudents: 'Estudiantes Totales',
      facultyMembers: 'Miembros de la Facultad',
      avgPerformance: 'Rendimiento Promedio',
      monthlyRevenue: 'Ingresos Mensuales',
      attendanceRate: 'Tasa de Asistencia',
      activeMessages: 'Mensajes Activos',
      recentActivity: 'Actividad Reciente',
      quickActions: 'Acciones Rápidas',
      generateQR: 'Generar Código QR',
      generateCert: 'Generar Certificado',
      sendNotification: 'Enviar Notificación',
      liveChat: 'Chat en Vivo'
    },
    common: {
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      close: 'Cerrar',
      download: 'Descargar',
      upload: 'Subir',
      search: 'Buscar',
      filter: 'Filtrar',
      export: 'Exportar',
      loading: 'Cargando...',
      success: 'Éxito',
      error: 'Error',
      warning: 'Advertencia'
    },
    footer: {
      description: 'Potenciando la educación con soluciones de gestión escolar basadas en IA.',
      quickLinks: 'Enlaces Rápidos',
      legal: 'Legal',
      privacyPolicy: 'Política de Privacidad',
      cookiePolicy: 'Política de Cookies',
      copyright: '© 2025 AI Smart School. Todos los derechos reservados.'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      operations: 'Opérations',
      reports: 'Rapports',
      dashboard: 'Tableau de bord',
      assignments: 'Devoirs',
      chat: 'Chat',
      pricing: 'Tarifs',
      about: 'À propos'
    },
    home: {
      heroTitle: 'Gestion Scolaire Intelligente IA',
      heroSubtitle: 'Renforcer l\'éducation grâce à des solutions de gestion scolaire alimentées par l\'IA',
      getStarted: 'Commencer',
      learnMore: 'En Savoir Plus',
      syllabusTitle: 'Programme d\'IA',
      operationsTitle: 'Opérations Scolaires',
      studentsManagement: 'Gestion des Étudiants',
      facultyManagement: 'Gestion de la Faculté',
      performanceTracking: 'Suivi des Performances'
    },
    dashboard: {
      title: 'Tableau de Bord en Temps Réel',
      subtitle: 'Analyses et informations en direct',
      totalStudents: 'Étudiants Totaux',
      facultyMembers: 'Membres de la Faculté',
      avgPerformance: 'Performance Moyenne',
      monthlyRevenue: 'Revenus Mensuels',
      attendanceRate: 'Taux de Présence',
      activeMessages: 'Messages Actifs',
      recentActivity: 'Activité Récente',
      quickActions: 'Actions Rapides',
      generateQR: 'Générer un Code QR',
      generateCert: 'Générer un Certificat',
      sendNotification: 'Envoyer une Notification',
      liveChat: 'Chat en Direct'
    },
    common: {
      save: 'Sauvegarder',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      close: 'Fermer',
      download: 'Télécharger',
      upload: 'Téléverser',
      search: 'Rechercher',
      filter: 'Filtrer',
      export: 'Exporter',
      loading: 'Chargement...',
      success: 'Succès',
      error: 'Erreur',
      warning: 'Avertissement'
    },
    footer: {
      description: 'Renforcer l\'éducation grâce à des solutions de gestion scolaire alimentées par l\'IA.',
      quickLinks: 'Liens Rapides',
      legal: 'Légal',
      privacyPolicy: 'Politique de Confidentialité',
      cookiePolicy: 'Politique des Cookies',
      copyright: '© 2025 AI Smart School. Tous droits réservés.'
    }
  },
  hi: {
    nav: {
      home: 'होम',
      operations: 'संचालन',
      reports: 'रिपोर्ट',
      dashboard: 'डैशबोर्ड',
      assignments: 'असाइनमेंट',
      chat: 'चैट',
      pricing: 'मूल्य निर्धारण',
      about: 'के बारे में'
    },
    home: {
      heroTitle: 'एआई स्मार्ट स्कूल प्रबंधन',
      heroSubtitle: 'एआई-संचालित स्कूल प्रबंधन समाधानों के माध्यम से शिक्षा को सशक्त बनाना',
      getStarted: 'शुरू करें',
      learnMore: 'और जानें',
      syllabusTitle: 'एआई पाठ्यक्रम',
      operationsTitle: 'स्कूल संचालन',
      studentsManagement: 'छात्र प्रबंधन',
      facultyManagement: 'संकाय प्रबंधन',
      performanceTracking: 'प्रदर्शन ट्रैकिंग'
    },
    dashboard: {
      title: 'रीयल-टाइम डैशबोर्ड',
      subtitle: 'लाइव विश्लेषण और अंतर्दृष्टि',
      totalStudents: 'कुल छात्र',
      facultyMembers: 'संकाय सदस्य',
      avgPerformance: 'औसत प्रदर्शन',
      monthlyRevenue: 'मासिक राजस्व',
      attendanceRate: 'उपस्थिति दर',
      activeMessages: 'सक्रिय संदेश',
      recentActivity: 'हाल की गतिविधि',
      quickActions: 'त्वरित क्रियाएं',
      generateQR: 'क्यूआर कोड जेनरेट करें',
      generateCert: 'प्रमाणपत्र जेनरेट करें',
      sendNotification: 'सूचना भेजें',
      liveChat: 'लाइव चैट सपोर्ट'
    },
    common: {
      save: 'सहेजें',
      cancel: 'रद्द करें',
      delete: 'हटाएं',
      edit: 'संपादित करें',
      close: 'बंद करें',
      download: 'डाउनलोड करें',
      upload: 'अपलोड करें',
      search: 'खोजें',
      filter: 'फ़िल्टर करें',
      export: 'निर्यात करें',
      loading: 'लोड हो रहा है...',
      success: 'सफलता',
      error: 'त्रुटि',
      warning: 'चेतावनी'
    },
    footer: {
      description: 'एआई-संचालित स्कूल प्रबंधन समाधानों के माध्यम से शिक्षा को सशक्त बनाना।',
      quickLinks: 'त्वरित लिंक',
      legal: 'कानूनी',
      privacyPolicy: 'गोपनीयता नीति',
      cookiePolicy: 'कुकी नीति',
      copyright: '© 2025 AI Smart School। सर्वाधिकार सुरक्षित।'
    }
  }
};

// Get current language from localStorage or default to English
let currentLanguage = localStorage.getItem('language') || 'en';

// Get translation
function t(key) {
  const keys = key.split('.');
  let value = translations[currentLanguage];
  
  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      // Fallback to English if translation not found
      value = translations.en;
      for (const k of keys) {
        if (value && value[k]) {
          value = value[k];
        } else {
          return key; // Return key if not found
        }
      }
      break;
    }
  }
  
  return value;
}

// Change language
function changeLanguage(lang) {
  if (!LANGUAGES[lang]) {
    console.error('Language not supported:', lang);
    return;
  }
  
  currentLanguage = lang;
  localStorage.setItem('language', lang);
  
  // Update page content
  translatePage();
  
  // Show notification
  showNotification(`Language changed to ${LANGUAGES[lang]} ✓`, 'success');
}

// Translate page content
function translatePage() {
  // Translate elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    element.textContent = t(key);
  });
  
  // Translate placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.getAttribute('data-i18n-placeholder');
    element.placeholder = t(key);
  });
  
  // Update language selector if exists
  const langSelector = document.getElementById('languageSelector');
  if (langSelector) {
    langSelector.value = currentLanguage;
  }
}

// Create language selector
function createLanguageSelector() {
  const selector = document.createElement('div');
  selector.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: white;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.15);
    z-index: 1000;
  `;
  
  selector.innerHTML = `
    <div style="margin-bottom: 0.5rem; font-weight: 600;">🌐 Language</div>
    <select id="languageSelector" onchange="changeLanguage(this.value)" style="width: 100%; padding: 0.5rem; border: 2px solid #e2e8f0; border-radius: 8px; cursor: pointer;">
      ${Object.entries(LANGUAGES).map(([code, name]) => 
        `<option value="${code}" ${code === currentLanguage ? 'selected' : ''}>${name}</option>`
      ).join('')}
    </select>
  `;
  
  document.body.appendChild(selector);
}

// Initialize i18n
function initializeI18n() {
  // Translate page on load
  translatePage();
  
  // Create language selector
  createLanguageSelector();
  
  console.log('i18n initialized with language:', currentLanguage);
}

// Auto-initialize on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeI18n);
} else {
  initializeI18n();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { t, changeLanguage, LANGUAGES, currentLanguage };
}
