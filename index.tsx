/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

const app = document.getElementById('app');
const viewSwitcherContainer = document.getElementById('view-switcher-container');

// --- DATA ---

// Fix: Define user types as a discriminated union for type safety.
// This ensures that `currentUser` can be assigned any user type without error
// and allows for type narrowing based on the `role` property.
type AdminUser = {
  name: string;
  role: 'Admin';
};
type FacilitatorUser = {
  name: string;
  role: 'Facilitator';
};
type ParticipantUser = {
  name: string;
  role: 'Participant';
  company: string;
};
type ClientPICUser = {
    name: string;
    role: 'Client PIC';
    company: string;
};
type User = AdminUser | FacilitatorUser | ParticipantUser | ClientPICUser;


// Define user roles
const adminUser: AdminUser = {
  name: 'Admin L&D',
  role: 'Admin'
};
const facilitatorUser: FacilitatorUser = {
  name: 'Rizky Ananda',
  role: 'Facilitator'
};
const participantUser: ParticipantUser = {
  name: 'Budi Hartono',
  role: 'Participant',
  company: 'Nusantara Tech'
};
const clientPICUser: ClientPICUser = {
    name: 'Dewi Lestari',
    role: 'Client PIC',
    company: 'Nusantara Tech'
};


// Helper function to create default post-training progress
const createInitialProgress = () => ({
    mentoring1: { status: 'Tersedia', verbatim: '', category: '', score: 0 },
    mentoring2: { status: 'Terkunci', verbatim: '', category: '', score: 0 },
    finalExam: { status: 'Terkunci', scores: {}, topic: '' }
});

// Data dummy untuk semua sesi pelatihan yang ada
let allSessions = [
  {
    id: 1,
    title: 'Effective Communication Skills-2024-08-01',
    date: '2024-08-01',
    type: 'Public',
    company: null,
    facilitator: 'Rizky Ananda',
    status: 'Upcoming',
    trainingMaterial: null,
    assessmentFile: null,
    participants: [
        { name: 'Budi Hartono', company: 'Nusantara Tech', attendance: 'Belum Dikonfirmasi', preTest: 0, postTest: 0, actionPlan: '', postTrainingProgress: createInitialProgress(), certificateFile: null, individualReportFile: null },
        { name: 'Ani Wijaya', company: 'Example Corp', attendance: 'Belum Dikonfirmasi', preTest: 0, postTest: 0, actionPlan: '', postTrainingProgress: createInitialProgress(), certificateFile: null, individualReportFile: null },
    ],
    objective: 'Meningkatkan kemampuan peserta dalam menyampaikan ide dan informasi secara jelas, persuasif, dan efektif dalam berbagai situasi profesional.',
    competencies: [
      { name: 'Active Listening', indicators: ['Mampu mengidentifikasi poin utama', 'Memberikan feedback yang relevan', 'Menghindari interupsi'] },
      { name: 'Clarity of Speech', indicators: ['Menggunakan bahasa yang mudah dipahami', 'Struktur bicara yang logis', 'Volume dan intonasi yang sesuai'] },
      { name: 'Non-verbal Communication', indicators: ['Mempertahankan kontak mata', 'Menggunakan gestur yang mendukung pesan', 'Postur tubuh yang terbuka'] }
    ]
  },
  {
    id: 4,
    title: 'Project Management Mastery-2024-08-15',
    date: '2024-08-15',
    type: 'Public',
    company: null,
    facilitator: 'Rizky Ananda',
    status: 'Completed',
    trainingMaterial: 'Project-Management-Slides.pdf',
    assessmentFile: 'Project-Management-Assessments.xlsx',
    participants: [
      { name: 'Joko Susilo', company: 'Sinar Jaya Group', attendance: 'Hadir', preTest: 75, postTest: 90, actionPlan: 'Fokus pada penerapan Scrum dalam proyek kecil tim.', postTrainingProgress: createInitialProgress(), certificateFile: 'Joko-Susilo-Certificate.pdf', individualReportFile: 'Joko-Susilo-Report.pdf' },
      { name: 'Kartika Dewi', company: 'Nusantara Tech', attendance: 'Hadir', preTest: 80, postTest: 95, actionPlan: 'Membuat matriks manajemen risiko untuk proyek saat ini.', postTrainingProgress: createInitialProgress(), certificateFile: null, individualReportFile: null },
    ],
    objective: 'Mengajarkan metodologi manajemen proyek modern untuk meningkatkan efisiensi penyelesaian proyek.',
    competencies: [
      { name: 'Scrum Framework', indicators: ['Memahami peran (Product Owner, Scrum Master)', 'Menjalankan sprint planning', 'Melakukan daily stand-up'] },
      { name: 'Risk Management', indicators: ['Mengidentifikasi potensi risiko', 'Membuat rencana mitigasi', 'Memonitor risiko secara berkala'] },
      { name: 'Stakeholder Communication', indicators: ['Membuat laporan progres', 'Mengelola ekspektasi stakeholder', 'Menangani feedback'] }
    ]
  },
  {
    id: 5,
    title: 'Advanced Sales for Example Corp-2024-09-05',
    date: '2024-09-05',
    type: 'In-House',
    company: 'Example Corp',
    facilitator: 'Rizky Ananda',
    status: 'Ongoing',
    trainingMaterial: 'Advanced-Sales-Playbook.pdf',
    assessmentFile: null,
    participants: [
      { name: 'Oscar Wijaya', company: 'Example Corp', attendance: 'Hadir', preTest: 0, postTest: 0, actionPlan: '', postTrainingProgress: createInitialProgress(), certificateFile: null, individualReportFile: null },
      { name: 'Putri Ayu', company: 'Example Corp', attendance: 'Belum Dikonfirmasi', preTest: 0, postTest: 0, actionPlan: '', postTrainingProgress: createInitialProgress(), certificateFile: null, individualReportFile: null },
    ],
    objective: 'Meningkatkan teknik negosiasi dan penutupan penjualan bagi tim sales Example Corp.',
    competencies: [
        { name: 'Negotiation Skills', indicators: ['Memahami teknik BATNA', 'Melakukan active listening saat negosiasi', 'Mencapai win-win solution'] },
        { name: 'Closing Techniques', indicators: ['Mengidentifikasi sinyal pembelian', 'Menggunakan teknik trial close', 'Menangani keberatan (objection handling)'] },
        { name: 'CRM Management', indicators: ['Mencatat interaksi klien secara akurat', 'Mengelola sales pipeline', 'Menggunakan data untuk follow-up'] }
    ]
  },
  {
    id: 6,
    title: 'Leadership for Nusantara Tech-2024-07-20',
    date: '2024-07-20',
    type: 'In-House',
    company: 'Nusantara Tech',
    facilitator: 'Rizky Ananda',
    status: 'Completed',
    trainingMaterial: 'Leadership-Principles.pdf',
    assessmentFile: 'Leadership-Assessments.xlsx',
    participants: [
      { 
        name: 'Budi Hartono', 
        company: 'Nusantara Tech',
        attendance: 'Hadir', 
        preTest: 82, 
        postTest: 94, 
        actionPlan: 'Menerapkan sesi 1-on-1 mingguan dengan anggota tim.',
        postTrainingProgress: {
            mentoring1: { status: 'Selesai', verbatim: 'Saya berhasil memediasi konflik tim dengan menerapkan active listening.', category: 'STAR', score: 90 },
            mentoring2: { status: 'Selesai', verbatim: 'Diskusi berjalan lancar, berhasil mengidentifikasi akar masalah.', category: 'STAR', score: 95 },
            finalExam: { status: 'Selesai', scores: { 'Situational Leadership': 92, 'Decision Making': 88 }, topic: 'Studi Kasus: Resolusi Konflik Tim' }
        },
        certificateFile: 'Budi-Hartono-Completion-Cert.pdf',
        individualReportFile: 'Budi-Hartono-Individual-Report.pdf'
      },
    ],
    objective: 'Mengembangkan kapabilitas kepemimpinan untuk manajer baru di Nusantara Tech.',
    competencies: [
        { name: 'Situational Leadership', indicators: ['Mampu menyesuaikan gaya kepemimpinan', 'Memberikan delegasi yang efektif', 'Memberikan coaching & mentoring'] },
        { name: 'Decision Making', indicators: ['Menganalisis data sebelum mengambil keputusan', 'Membuat keputusan tepat waktu', 'Mengkomunikasikan keputusan dengan jelas'] },
    ]
  }
];

// --- STATE MANAGEMENT ---
let currentUser: User = adminUser; // Start with admin view

function switchUser(role) {
    if (role === 'Facilitator') {
        currentUser = facilitatorUser;
    } else if (role === 'Participant') {
        currentUser = participantUser;
    } else if (role === 'Client PIC') {
        currentUser = clientPICUser;
    } else { // Admin
        currentUser = adminUser;
    }
    renderApp();
}

// --- RENDER FUNCTIONS ---

function renderApp() {
    if (!app || !viewSwitcherContainer) return;
    
    renderViewSwitcher();
    
    if (currentUser.role === 'Facilitator') {
        renderFacilitatorDashboard();
    } else if (currentUser.role === 'Participant') {
        renderParticipantDashboard();
    } else if (currentUser.role === 'Client PIC') {
        renderClientPICDashboard();
    } else { // Admin
        renderAdminDashboard();
    }
}

function renderViewSwitcher() {
    if (!viewSwitcherContainer) return;
    viewSwitcherContainer.innerHTML = `
        <div class="view-switcher">
            <button class="switcher-btn ${currentUser.role === 'Admin' ? 'active' : ''}" data-role="Admin">
                Tampilan Admin
            </button>
            <button class="switcher-btn ${currentUser.role === 'Facilitator' ? 'active' : ''}" data-role="Facilitator">
                Tampilan Fasilitator
            </button>
            <button class="switcher-btn ${currentUser.role === 'Participant' ? 'active' : ''}" data-role="Participant">
                Tampilan Peserta
            </button>
            <button class="switcher-btn ${currentUser.role === 'Client PIC' ? 'active' : ''}" data-role="Client PIC">
                Tampilan Client PIC
            </button>
        </div>
    `;
}

function renderAdminDashboard() {
    if (!app) return;

    const sessionListItems = allSessions.map(session => `
        <li class="session-item">
            <div class="session-info">
              <span class="session-item-title admin-session-link" data-session-id="${session.id}" role="button">${session.title}</span>
              <div class="session-item-details">${session.type === 'In-House' ? session.company : 'Public Training'} | Fasilitator: ${session.facilitator}</div>
            </div>
            <div class="session-actions">
                ${session.status === 'Completed' ? `
                    <button class="action-btn manage-reports-btn" data-session-id="${session.id}">Kelola Laporan</button>
                    <button class="action-btn manage-certificates-btn" data-session-id="${session.id}">Kelola Sertifikat</button>
                ` : ''}
                <span class="status-badge status-${session.status.toLowerCase()}">${session.status}</span>
            </div>
        </li>
    `).join('');

    app.innerHTML = `
        <div class="dashboard-container">
          <h2>Dasbor Admin</h2>
          <div class="profile-info">
            <h3>Selamat Datang, ${currentUser.name}!</h3>
            <p>Kelola semua sesi pelatihan, laporan, dan sertifikat dari sini.</p>
          </div>
          <div class="dashboard-actions">
              <button class="btn-primary" id="create-session-btn">Buat Sesi Pelatihan Baru</button>
              <button class="btn-secondary" id="export-data-btn">Ekspor Semua Data (Excel)</button>
          </div>
          <div class="sessions-container">
            <h3>Semua Sesi Pelatihan (${allSessions.length})</h3>
            <ul class="sessions-list">
              ${sessionListItems.length > 0 ? sessionListItems : '<li>Belum ada sesi pelatihan yang dibuat.</li>'}
            </ul>
          </div>
        </div>
    `;
}

function renderFacilitatorDashboard() {
  if (!app) return;

  const assignedSessions = allSessions.filter(session => session.facilitator === currentUser.name);

  const sessionListItems = assignedSessions.map(session => {
    const companyInfo = session.type === 'In-House' ? `<div class="session-item-details">Perusahaan: ${session.company}</div>` : '<div class="session-item-details">Public Training</div>';
    const statusClass = session.status.toLowerCase();
    const materialButtonText = session.trainingMaterial ? `Materi Terupload` : 'Upload Materi';
    const materialButtonClass = session.trainingMaterial ? 'uploaded' : '';
    const hasAssessments = !!session.assessmentFile;


    return `
      <li class="session-item">
        <div class="session-info">
          <span class="session-item-title session-details-link" data-session-id="${session.id}" role="button" tabindex="0">
            ${session.title}
          </span>
          ${companyInfo}
        </div>
        <div class="session-meta">
          <span class="status-badge status-${statusClass}">${session.status}</span>
          <div class="session-actions">
            ${hasAssessments ? `<button class="action-btn view-assessments-btn" data-session-id="${session.id}">Lihat Asesmen</button>` : ''}
            <button class="action-btn manage-participants-btn" data-session-id="${session.id}">
              Kelola Peserta (${session.participants.length})
            </button>
            <button class="action-btn upload-material-btn ${materialButtonClass}" data-session-id="${session.id}">
              ${materialButtonText}
            </button>
          </div>
        </div>
      </li>
    `;
  }).join('');

  app.innerHTML = `
    <div class="dashboard-container">
      <h2>Dasbor Fasilitator</h2>
      <div class="profile-info">
        <h3>Selamat Datang, ${currentUser.name}!</h3>
        <p>Anda memiliki ${assignedSessions.length} sesi yang di-assign.</p>
      </div>
      
      <div class="sessions-container">
        <h3>Sesi Pelatihan Anda</h3>
        <ul class="sessions-list">
          ${sessionListItems.length > 0 ? sessionListItems : '<li>Tidak ada sesi yang di-assign untuk Anda saat ini.</li>'}
        </ul>
      </div>
    </div>
  `;
}

function getParticipantActionButton(session, participantData) {
    const calendlyLink = 'https://calendly.com/teiradwain-lnd-indonesia/professional-mentoring-with-l-d-indonesia';
    const progress = participantData.postTrainingProgress;

    if (session.status !== 'Completed') {
        return `<button class="action-btn view-progress-btn" data-session-id="${session.id}">Lihat Detail & Progres</button>`;
    }

    let primaryAction = '';
    
    if (progress.mentoring1.status === 'Tersedia') {
        primaryAction = `<a href="${calendlyLink}" target="_blank" class="action-btn schedule-btn" data-session-id="${session.id}" data-participant-name="${participantData.name}" data-action="schedule-mentoring-1">Jadwalkan Online Mentoring #1</a>`;
    } else if (progress.mentoring1.status === 'Terjadwal') {
        primaryAction = `<button class="action-btn" disabled>Menunggu Mentoring #1</button>`;
    } else if (progress.mentoring1.status === 'Selesai' && progress.mentoring2.status === 'Tersedia') {
        primaryAction = `<a href="${calendlyLink}" target="_blank" class="action-btn schedule-btn" data-session-id="${session.id}" data-participant-name="${participantData.name}" data-action="schedule-mentoring-2">Jadwalkan Online Mentoring #2</a>`;
    } else if (progress.mentoring2.status === 'Terjadwal') {
        primaryAction = `<button class="action-btn" disabled>Menunggu Mentoring #2</button>`;
    } else if (progress.mentoring2.status === 'Selesai' && progress.finalExam.status === 'Tersedia') {
        primaryAction = `<a href="${calendlyLink}" target="_blank" class="action-btn schedule-btn" data-session-id="${session.id}" data-participant-name="${participantData.name}" data-action="schedule-final-exam">Jadwalkan Final Exam</a>`;
    } else if (progress.finalExam.status === 'Terjadwal') {
        primaryAction = `<button class="action-btn" disabled>Menunggu Final Exam</button>`;
    } else if (progress.finalExam.status === 'Selesai') {
        if (participantData.certificateFile) {
            primaryAction = `<button class="action-btn download-certificate-btn" data-filename="${participantData.certificateFile}">Download Sertifikat</button>`;
        } else {
            primaryAction = `<button class="action-btn" disabled>Menunggu Sertifikat</button>`;
        }
    }

    const secondaryAction = `<button class="action-btn secondary-action-btn view-progress-btn" data-session-id="${session.id}">Lihat Detail & Progres</button>`;
    
    // If there is a primary action, show the secondary button too.
    if (primaryAction) {
        return `${primaryAction}${secondaryAction}`;
    }
    
    // Fallback if no specific action is available but session is completed
    return secondaryAction;
}

function renderParticipantDashboard() {
    if (!app) return;

    const mySessions = allSessions.filter(session =>
        session.participants.some(p => p.name === currentUser.name)
    );

    const sessionListItems = mySessions.map(session => {
        const statusClass = session.status.toLowerCase();
        const participantData = session.participants.find(p => p.name === currentUser.name);
        if (!participantData) return '';

        const actionButtons = getParticipantActionButton(session, participantData);
        
        return `
            <li class="session-item">
                <div class="session-info">
                    <span class="session-item-title">${session.title}</span>
                    <div class="session-item-details">${session.type === 'In-House' ? session.company : 'Public Training'}</div>
                </div>
                <div class="session-meta">
                    <span class="status-badge status-${statusClass}">${session.status}</span>
                    <div class="session-actions">
                         ${actionButtons}
                    </div>
                </div>
            </li>
        `;
    }).join('');

    app.innerHTML = `
        <div class="dashboard-container participant-dashboard">
            <h2>Dasbor Peserta</h2>
            <div class="profile-info">
                <h3>Selamat Datang, ${currentUser.name}!</h3>
                <p>Anda terdaftar di ${mySessions.length} sesi pelatihan.</p>
            </div>
            <div class="sessions-container">
                <h3>Sesi Pelatihan Saya</h3>
                <ul class="sessions-list">
                    ${sessionListItems.length > 0 ? sessionListItems : '<li>Anda belum terdaftar di sesi pelatihan manapun.</li>'}
                </ul>
            </div>
        </div>
    `;
}

function renderClientPICDashboard() {
    if (!app || currentUser.role !== 'Client PIC') return;

    const picCompany = currentUser.company;
    const companyParticipants = [];

    allSessions.forEach(session => {
        session.participants.forEach(participant => {
            if (participant.company === picCompany) {
                companyParticipants.push({
                    ...participant,
                    sessionTitle: session.title,
                });
            }
        });
    });

    const getProgressStep = (label, status) => {
        let icon = '🔒';
        let statusClass = 'locked';

        if (status === 'Selesai' || status === 'Hadir') {
            icon = '✔️';
            statusClass = 'completed';
        } else if (status === 'Tersedia' || status === 'Terjadwal' || (typeof status === 'number' && status > 0)) {
            icon = '⏳';
            statusClass = 'inprogress';
        }

        return `<div class="progress-step ${statusClass}">
            <span class="progress-icon">${icon}</span>
            <span class="progress-label">${label}</span>
        </div>`;
    };

    const participantCards = companyParticipants.map(p => {
        const progress = p.postTrainingProgress;
        return `
            <div class="participant-progress-card">
                <div>
                    <div class="participant-card-header">
                        <h4>${p.name}</h4>
                        <span class="session-title-tag">${p.sessionTitle}</span>
                    </div>
                    <div class="progress-tracker">
                        ${getProgressStep('Pre/Post Test', p.postTest > 0 ? 'Selesai' : 'Tersedia')}
                        ${getProgressStep('Mentoring #1', progress.mentoring1.status)}
                        ${getProgressStep('Mentoring #2', progress.mentoring2.status)}
                        ${getProgressStep('Final Exam', progress.finalExam.status)}
                        ${getProgressStep('Laporan Individual', p.individualReportFile ? 'Selesai' : 'Terkunci')}
                    </div>
                </div>
                <div class="participant-card-footer">
                    ${p.individualReportFile
                        ? `<button class="action-btn download-report-btn" data-filename="${p.individualReportFile}">Download Laporan</button>`
                        : `<span class="report-status">Laporan belum tersedia.</span>`
                    }
                </div>
            </div>
        `;
    }).join('');

    app.innerHTML = `
        <div class="dashboard-container client-pic-dashboard">
          <h2>Dasbor Client PIC</h2>
          <div class="profile-info">
            <h3>Selamat Datang, ${currentUser.name}!</h3>
            <p>Lacak progres peserta dari <strong>${picCompany}</strong> di bawah ini.</p>
          </div>
          <div class="participants-grid">
            ${participantCards.length > 0 ? participantCards : '<p>Tidak ada peserta dari perusahaan Anda yang terdaftar dalam sesi pelatihan.</p>'}
          </div>
        </div>
    `;
}



// --- MODAL FUNCTIONS ---

function removeExistingModals() {
    document.querySelectorAll('.modal-overlay').forEach(modal => modal.remove());
}

function showCreateSessionModal() {
    removeExistingModals();

    const competencyFields = (index) => `
        <div class="competency-group">
            <h5>Kompetensi #${index}</h5>
            <div class="form-group">
                <input type="text" name="comp-name-${index}" placeholder="Nama Kompetensi" required>
            </div>
            <div class="form-group indicator-input">
                <input type="text" name="indicator-${index}-1" placeholder="Indikator Penilaian 1" required>
                <input type="text" name="indicator-${index}-2" placeholder="Indikator Penilaian 2" required>
                <input type="text" name="indicator-${index}-3" placeholder="Indikator Penilaian 3" required>
            </div>
        </div>
    `;

    const modalHTML = `
        <div class="modal-overlay" id="create-session-modal">
            <div class="modal-content large-modal">
                <div class="modal-header">
                    <h4>Buat Sesi Pelatihan Baru</h4>
                    <button class="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="create-session-form">
                        <div class="form-group">
                            <label for="session-title">Judul Pelatihan</label>
                            <input type="text" id="session-title" name="title" required>
                        </div>
                         <div class="form-group">
                            <label for="session-date">Tanggal Pelatihan</label>
                            <input type="date" id="session-date" name="date" required>
                        </div>
                        <div class="form-group">
                            <label for="session-facilitator">Fasilitator</label>
                            <input type="text" id="session-facilitator" name="facilitator" required>
                        </div>
                        <div class="form-group">
                            <label for="session-type">Jenis Pelatihan</label>
                            <select id="session-type" name="type" required>
                                <option value="Public">Public</option>
                                <option value="In-House">In-House</option>
                            </select>
                        </div>
                        <div class="form-group" id="company-field" style="display: none;">
                            <label for="session-company">Nama Perusahaan Klien</label>
                            <input type="text" id="session-company" name="company">
                        </div>
                        
                        ${competencyFields(1)}
                        ${competencyFields(2)}
                        ${competencyFields(3)}

                        <div class="modal-footer">
                            <button type="submit" class="btn-primary">Simpan Sesi</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('create-session-modal');
    const form = document.getElementById('create-session-form');
    const typeSelect = document.getElementById('session-type');
    const companyField = document.getElementById('company-field');
    const companyInput = document.getElementById('session-company');

    typeSelect?.addEventListener('change', (e) => {
        if (e.target instanceof HTMLSelectElement && companyField && companyInput instanceof HTMLInputElement) {
            if (e.target.value === 'In-House') {
                companyField.style.display = 'block';
                companyInput.required = true;
            } else {
                companyField.style.display = 'none';
                companyInput.required = false;
            }
        }
    });

    if (form instanceof HTMLFormElement) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            const newSession = {
                id: Math.max(...allSessions.map(s => s.id)) + 1,
                title: `${data.title as string}-${data.date as string}`,
                date: data.date as string,
                type: data.type as string,
                company: data.type === 'In-House' ? data.company as string : null,
                facilitator: data.facilitator as string,
                status: 'Upcoming', 
                trainingMaterial: null,
                assessmentFile: null,
                participants: [], 
                objective: '', 
                competencies: [1, 2, 3].map(i => ({
                    name: data[`comp-name-${i}`] as string,
                    indicators: [
                        data[`indicator-${i}-1`] as string,
                        data[`indicator-${i}-2`] as string,
                        data[`indicator-${i}-3`] as string,
                    ]
                }))
            };
            allSessions.push(newSession);
            modal?.remove();
            renderApp();
        });
    }

    modal?.addEventListener('click', (e) => {
        const target = e.target;
        if (target instanceof HTMLElement && (target.classList.contains('modal-overlay') || target.closest('.modal-close-btn'))) {
            modal.remove();
        }
    });
}

function showManageParticipantsModal(sessionId) {
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;
    removeExistingModals();

    const renderAttendanceTab = (participants) => `
        <div class="modal-section">
            <h4>Konfirmasi Kehadiran</h4>
            <table class="attendance-table">
                <thead><tr><th>Nama Peserta</th><th>Status Kehadiran</th></tr></thead>
                <tbody>
                    ${participants.map((p, index) => `
                        <tr class="participant-row">
                            <td>${p.name}</td>
                            <td class="attendance-radios">
                                <label><input type="radio" name="attendance-${index}" value="Hadir" ${p.attendance === 'Hadir' ? 'checked' : ''}> Hadir</label>
                                <label><input type="radio" name="attendance-${index}" value="Tidak Hadir" ${p.attendance === 'Tidak Hadir' ? 'checked' : ''}> Tidak Hadir</label>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        ${session.status === 'Completed' ? `
        <div class="modal-section">
            <h4>Input Nilai Awal</h4>
            <table class="score-table">
                <thead><tr><th>Nama Peserta</th><th>Pre-Test</th><th>Post-Test</th><th>Action Plan</th></tr></thead>
                <tbody>
                    ${participants.map((p, index) => `
                        <tr>
                            <td>${p.name}</td>
                            <td><input type="number" class="score-input" data-participant-index="${index}" data-score-type="preTest" value="${p.preTest || ''}" min="0" max="100"></td>
                            <td><input type="number" class="score-input" data-participant-index="${index}" data-score-type="postTest" value="${p.postTest || ''}" min="0" max="100"></td>
                            <td><textarea class="action-plan-input" data-participant-index="${index}" data-score-type="actionPlan">${p.actionPlan || ''}</textarea></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>` : ''}
    `;

    const renderMentoringTab = (mentoringNumber, participants) => {
        const categories = ['STAR', 'Theoretical', 'Vague', 'Tidak Hadir'];
        return `
            <table class="score-table">
                <thead>
                    <tr>
                        <th>Nama Peserta</th>
                        <th>Ekstrak Verbatim Jawaban</th>
                        <th>Kategori Jawaban</th>
                        <th>Nilai</th>
                    </tr>
                </thead>
                <tbody>
                    ${participants.map((p, index) => `
                        <tr>
                            <td>${p.name}</td>
                            <td><textarea class="verbatim-input" data-participant-index="${index}" data-mentoring-number="${mentoringNumber}" placeholder="Masukkan verbatim...">${p.postTrainingProgress[`mentoring${mentoringNumber}`].verbatim || ''}</textarea></td>
                            <td>
                                <select class="category-select" data-participant-index="${index}" data-mentoring-number="${mentoringNumber}">
                                    <option value="">Pilih Kategori</option>
                                    ${categories.map(cat => `<option value="${cat}" ${p.postTrainingProgress[`mentoring${mentoringNumber}`].category === cat ? 'selected' : ''}>${cat}</option>`).join('')}
                                </select>
                            </td>
                            <td><input type="number" class="score-input" data-participant-index="${index}" data-mentoring-number="${mentoringNumber}" value="${p.postTrainingProgress[`mentoring${mentoringNumber}`].score || ''}" min="0" max="100"></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    };

    const renderFinalExamTab = (participants, competencies) => {
        return `
             <table class="score-table">
                <thead>
                    <tr>
                        <th>Nama Peserta</th>
                        <th>Topik Final Exam</th>
                        ${competencies.map(c => `<th>${c.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${participants.map((p, index) => `
                        <tr>
                            <td>${p.name}</td>
                            <td><textarea class="text-input" data-participant-index="${index}" data-score-type="finalExamTopic">${p.postTrainingProgress.finalExam.topic || ''}</textarea></td>
                            ${competencies.map(c => `
                                <td><input type="number" class="score-input" data-participant-index="${index}" data-competency-name="${c.name}" value="${p.postTrainingProgress.finalExam.scores[c.name] || ''}" min="0" max="100"></td>
                            `).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    };

    const modalHTML = `
    <div class="modal-overlay" id="manage-participants-modal">
      <div class="modal-content large-modal">
        <div class="modal-header">
          <h4>Kelola Peserta: ${session.title}</h4>
          <button class="modal-close-btn" aria-label="Tutup">&times;</button>
        </div>
        <div class="modal-body">
            <nav class="modal-tabs">
                <button class="tab-link active" data-tab="tab-attendance">Absensi & Nilai Awal</button>
                <button class="tab-link" data-tab="tab-mentoring1">Mentoring #1</button>
                <button class="tab-link" data-tab="tab-mentoring2">Mentoring #2</button>
                <button class="tab-link" data-tab="tab-final-exam">Final Exam</button>
            </nav>
            <form id="manage-participants-form">
                <div id="tab-attendance" class="tab-pane active">
                    ${renderAttendanceTab(session.participants)}
                </div>
                <div id="tab-mentoring1" class="tab-pane">
                    ${renderMentoringTab(1, session.participants)}
                </div>
                <div id="tab-mentoring2" class="tab-pane">
                    ${renderMentoringTab(2, session.participants)}
                </div>
                <div id="tab-final-exam" class="tab-pane">
                     ${renderFinalExamTab(session.participants, session.competencies)}
                </div>
                <div class="modal-footer">
                    <button type="submit" class="btn-primary">Simpan Semua Perubahan</button>
                </div>
            </form>
        </div>
      </div>
    </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('manage-participants-modal');
    const form = document.getElementById('manage-participants-form');
    
    modal?.querySelector('.modal-tabs')?.addEventListener('click', e => {
        const target = e.target;
        if (target instanceof HTMLButtonElement && target.matches('.tab-link')) {
            modal.querySelectorAll('.tab-link').forEach(btn => btn.classList.remove('active'));
            modal.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
            target.classList.add('active');
            const tabId = target.dataset.tab;
            const pane = modal.querySelector(`#${tabId}`);
            if(pane) pane.classList.add('active');
        }
    });

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        session.participants.forEach((p, index) => {
            const attendanceRadio = document.querySelector(`input[name="attendance-${index}"]:checked`);
            if (attendanceRadio instanceof HTMLInputElement) p.attendance = attendanceRadio.value;
            if (session.status === 'Completed') {
                const preTestInput = document.querySelector(`.score-input[data-participant-index="${index}"][data-score-type="preTest"]`);
                const postTestInput = document.querySelector(`.score-input[data-participant-index="${index}"][data-score-type="postTest"]`);
                const actionPlanInput = document.querySelector(`.action-plan-input[data-participant-index="${index}"][data-score-type="actionPlan"]`);
                if (preTestInput instanceof HTMLInputElement) p.preTest = parseInt(preTestInput.value, 10) || 0;
                if (postTestInput instanceof HTMLInputElement) p.postTest = parseInt(postTestInput.value, 10) || 0;
                if (actionPlanInput instanceof HTMLTextAreaElement) p.actionPlan = actionPlanInput.value || '';
            }

            [1, 2].forEach(num => {
                const verbatimInput = document.querySelector(`textarea[data-participant-index="${index}"][data-mentoring-number="${num}"]`);
                const categorySelect = document.querySelector(`select[data-participant-index="${index}"][data-mentoring-number="${num}"]`);
                const scoreInput = document.querySelector(`input[data-participant-index="${index}"][data-mentoring-number="${num}"]`);
                
                if (verbatimInput instanceof HTMLTextAreaElement) p.postTrainingProgress[`mentoring${num}`].verbatim = verbatimInput.value;
                if (categorySelect instanceof HTMLSelectElement) p.postTrainingProgress[`mentoring${num}`].category = categorySelect.value;
                if (scoreInput instanceof HTMLInputElement) p.postTrainingProgress[`mentoring${num}`].score = parseInt(scoreInput.value, 10) || 0;
                
                if (p.postTrainingProgress[`mentoring${num}`].category && p.postTrainingProgress[`mentoring${num}`].status !== 'Terkunci') {
                     p.postTrainingProgress[`mentoring${num}`].status = 'Selesai';
                }
            });

            if(p.postTrainingProgress.mentoring1.status === 'Selesai' && p.postTrainingProgress.mentoring2.status === 'Terkunci') {
                p.postTrainingProgress.mentoring2.status = 'Tersedia';
            }
             if(p.postTrainingProgress.mentoring2.status === 'Selesai' && p.postTrainingProgress.finalExam.status === 'Terkunci') {
                 p.postTrainingProgress.finalExam.status = 'Tersedia';
             }
            
             const finalExamPane = document.getElementById('tab-final-exam');
            if (finalExamPane) {
                let examFinished = true;
                
                const topicInput = finalExamPane.querySelector(`textarea[data-participant-index="${index}"][data-score-type="finalExamTopic"]`);
                if (topicInput instanceof HTMLTextAreaElement) {
                    p.postTrainingProgress.finalExam.topic = topicInput.value || '';
                }

                session.competencies.forEach(c => {
                    const scoreInput = finalExamPane.querySelector(`input[data-participant-index="${index}"][data-competency-name="${c.name}"]`);
                    if (scoreInput instanceof HTMLInputElement) {
                        const scoreValue = scoreInput.value;
                        p.postTrainingProgress.finalExam.scores[c.name] = parseInt(scoreValue, 10) || 0;
                        if(!scoreValue) examFinished = false;
                    } else {
                        examFinished = false;
                    }
                });
                if(examFinished && p.postTrainingProgress.finalExam.status !== 'Terkunci') {
                    p.postTrainingProgress.finalExam.status = 'Selesai';
                }
            }
        });
        modal?.remove();
        renderApp(); 
    });

    modal?.addEventListener('click', (e) => {
        const target = e.target;
        if (target instanceof HTMLElement && (target.classList.contains('modal-overlay') || target.closest('.modal-close-btn'))) {
            modal.remove();
        }
    });
}


function showUploadModal(sessionId) {
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;
    removeExistingModals();

    const modalHTML = `
        <div class="modal-overlay" id="upload-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h4>Upload Materi: ${session.title}</h4>
                    <button class="modal-close-btn" aria-label="Tutup">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="upload-form">
                        <p>Pilih file PDF untuk diupload sebagai materi pelatihan.</p>
                        <input type="file" id="material-file-input" accept=".pdf" required>
                        <div class="modal-footer">
                            <button type="submit" class="btn-primary">Upload</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('upload-modal');
    const form = document.getElementById('upload-form');
    const fileInput = document.getElementById('material-file-input');

    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        if (fileInput instanceof HTMLInputElement && fileInput.files && fileInput.files.length > 0) {
            session.trainingMaterial = fileInput.files[0].name;
            modal?.remove();
            renderApp();
        } else {
            alert('Silakan pilih file terlebih dahulu.');
        }
    });

    modal?.addEventListener('click', (e) => {
        const target = e.target;
        if (target instanceof HTMLElement && (target.classList.contains('modal-overlay') || target.closest('.modal-close-btn'))) {
            modal.remove();
        }
    });
}

function showDetailsModal(sessionId) {
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;

    removeExistingModals();

    const competenciesHTML = session.competencies.map(comp => `
        <div class="competency-block">
            <h4>${comp.name}</h4>
            <ul>
                ${comp.indicators.map(indicator => `<li>${indicator}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    const modalHTML = `
        <div class="modal-overlay" id="details-modal">
            <div class="modal-content details-modal">
                <div class="modal-header">
                    <h4>Detail Sesi: ${session.title}</h4>
                    <button class="modal-close-btn" aria-label="Tutup">&times;</button>
                </div>
                <div class="modal-body">
                    <h3>Tujuan Pelatihan</h3>
                    <p>${session.objective}</p>
                    <hr class="modal-divider">
                    <h3>Target Kompetensi</h3>
                    ${competenciesHTML}
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('details-modal');
    modal?.addEventListener('click', (e) => {
        const target = e.target;
        if (target instanceof HTMLElement && (target.classList.contains('modal-overlay') || target.closest('.modal-close-btn'))) {
            modal.remove();
        }
    });
}

function showParticipantProgressModal(sessionId) {
    const session = allSessions.find(s => s.id === sessionId);
    const participantData = session?.participants.find(p => p.name === currentUser.name);
    if (!session || !participantData) return;

    removeExistingModals();
    
    const { postTrainingProgress: progress, certificateFile } = participantData;

    const renderProgressSection = (title, status, details) => {
        return `
            <div class="progress-block">
                <h4>${title} <span class="progress-status status-${status.toLowerCase().replace(/\s/g, '-')}">${status}</span></h4>
                ${status === 'Selesai' ? `<div class="progress-details">${details}</div>` : ''}
            </div>
        `;
    }

    const m1Details = `
        <p><strong>Kategori:</strong> ${progress.mentoring1.category || 'N/A'}</p>
        <p><strong>Nilai:</strong> ${progress.mentoring1.score}</p>
        <p><strong>Verbatim:</strong><span class="verbatim-text">${progress.mentoring1.verbatim || 'Tidak ada verbatim.'}</span></p>
    `;

    const m2Details = `
        <p><strong>Kategori:</strong> ${progress.mentoring2.category || 'N/A'}</p>
        <p><strong>Nilai:</strong> ${progress.mentoring2.score}</p>
        <p><strong>Verbatim:</strong><span class="verbatim-text">${progress.mentoring2.verbatim || 'Tidak ada verbatim.'}</span></p>
    `;

    const examDetails = `
        ${progress.finalExam.topic ? `<p><strong>Topik:</strong> ${progress.finalExam.topic}</p>` : ''}
        ${Object.keys(progress.finalExam.scores).length > 0 ? `
        <ul>
            ${Object.entries(progress.finalExam.scores).map(([comp, score]) => `<li><strong>${comp}:</strong> ${score}</li>`).join('')}
        </ul>
    ` : '<p>Nilai belum diinput.</p>'}`;

    const materialHTML = session.trainingMaterial
        ? `<div class="progress-item"><strong>Materi Pelatihan:</strong> <a href="#" onclick="alert('Simulasi download: ${session.trainingMaterial}')">${session.trainingMaterial}</a></div>`
        : '<div class="progress-item"><strong>Materi Pelatihan:</strong> Belum tersedia.</div>';
    
    const certificateHTML = certificateFile 
        ? `<div class="progress-item"><strong>Sertifikat:</strong> <a href="#" class="download-certificate-link" data-filename="${certificateFile}">${certificateFile}</a></div>`
        : '';

    const scoresHTML = `
        <div class="progress-item"><strong>Pre-Test:</strong> ${participantData.preTest}</div>
        <div class="progress-item"><strong>Post-Test:</strong> ${participantData.postTest}</div>
        <div class="progress-item"><strong>Action Plan:</strong><p class="action-plan-text">${participantData.actionPlan || 'Belum ada.'}</p></div>`;

    const modalHTML = `
        <div class="modal-overlay" id="progress-modal">
            <div class="modal-content large-modal">
                <div class="modal-header">
                    <h4>Detail & Progres: ${session.title}</h4>
                    <button class="modal-close-btn" aria-label="Tutup">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="modal-section">
                        <h3>Progres Saya</h3>
                        ${materialHTML}
                        ${scoresHTML}
                        ${certificateHTML}
                    </div>
                    <hr class="modal-divider">
                    <div class="modal-section">
                        <h3>Progres Pasca-Pelatihan</h3>
                        ${renderProgressSection('Online Mentoring #1', progress.mentoring1.status, m1Details)}
                        ${renderProgressSection('Online Mentoring #2', progress.mentoring2.status, m2Details)}
                        ${renderProgressSection('Final Exam', progress.finalExam.status, examDetails)}
                    </div>
                    <hr class="modal-divider">
                    <div class="modal-section">
                        <h3>Detail Pelatihan</h3>
                        <h4>Tujuan Pelatihan</h4>
                        <p>${session.objective}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('progress-modal');
    modal?.addEventListener('click', (e) => {
        const target = e.target;
        if (target instanceof HTMLElement) {
            if (target.matches('.download-certificate-link')) {
                 e.preventDefault();
                 alert(`Simulasi download sertifikat: ${target.dataset.filename}`);
            } else if (target.classList.contains('modal-overlay') || target.closest('.modal-close-btn')) {
                modal.remove();
            }
        }
    });
}

function showManageAssessmentsModal(sessionId) {
    removeExistingModals();
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;

    const modalHTML = `
        <div class="modal-overlay" id="manage-assessments-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h4>Kelola Asesmen Kelas: ${session.title}</h4>
                    <button class="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="upload-assessment-form">
                        <div class="form-group">
                            <label>File Saat Ini</label>
                            <p id="current-file-name">${session.assessmentFile || 'Belum ada file diupload.'}</p>
                        </div>
                        <div class="form-group">
                            <label for="assessment-file-input">Upload File Baru (Excel)</label>
                            <input type="file" id="assessment-file-input" class="assessment-file-input" accept=".xls,.xlsx" required>
                        </div>
                        <div class="modal-footer">
                           <button type="submit" class="btn-primary">Upload File</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('manage-assessments-modal');
    const form = document.getElementById('upload-assessment-form');

    form?.addEventListener('submit', e => {
        e.preventDefault();
        const fileInput = modal?.querySelector('#assessment-file-input');
        if (fileInput instanceof HTMLInputElement && fileInput.files && fileInput.files.length > 0) {
            const fileName = fileInput.files[0].name;
            session.assessmentFile = fileName;
            modal?.remove();
            renderApp();
        } else {
            alert('Silakan pilih file untuk diupload.');
        }
    });
    
    modal?.addEventListener('click', e => {
        const target = e.target;
        if (target instanceof HTMLElement) {
            if (target.closest('.modal-close-btn') || target.classList.contains('modal-overlay')) {
                modal.remove();
            }
        }
    });
}

function showViewAssessmentsModal(sessionId) {
    removeExistingModals();
    const session = allSessions.find(s => s.id === sessionId);
    if (!session || !session.assessmentFile) return;

    const modalHTML = `
        <div class="modal-overlay" id="view-assessments-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h4>Hasil Asesmen: ${session.title}</h4>
                    <button class="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <p>File hasil asesmen untuk seluruh kelas:</p>
                    <div class="assessment-file-view">
                         <a href="#" class="file-link" data-filename="${session.assessmentFile}">${session.assessmentFile}</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('view-assessments-modal');
    modal?.addEventListener('click', e => {
        const target = e.target;
        if (target instanceof HTMLElement) {
            if (target.matches('.file-link')) {
                e.preventDefault();
                alert(`Simulasi download: ${target.dataset.filename}`);
            } else if (target.closest('.modal-close-btn') || target.classList.contains('modal-overlay')) {
                modal.remove();
            }
        }
    });
}

function showManageCertificatesModal(sessionId) {
    removeExistingModals();
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;

    const renderParticipantList = () => {
        return session.participants.map((p, index) => `
            <li class="participant-cert-item" data-participant-index="${index}">
                <span class="participant-name">${p.name}</span>
                <div class="cert-status">
                    <span class="file-tag">${p.certificateFile || 'Belum diupload'}</span>
                    <label class="upload-cert-btn-label">
                        ${p.certificateFile ? 'Ganti' : 'Upload'}
                        <input type="file" class="upload-cert-input" accept=".pdf" style="display: none;">
                    </label>
                </div>
            </li>
        `).join('');
    };

    const modalHTML = `
        <div class="modal-overlay" id="manage-certificates-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h4>Unggah Sertifikat Penyelesaian: ${session.title}</h4>
                    <button class="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Upload file sertifikat (PDF) untuk setiap peserta yang telah menyelesaikan pelatihan.</p>
                    <ul class="certificate-management-list">
                        ${renderParticipantList()}
                    </ul>
                </div>
                 <div class="modal-footer">
                    <button class="btn-secondary" id="close-cert-modal">Selesai</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('manage-certificates-modal');
    
    modal?.addEventListener('change', e => {
        const target = e.target;
        if (target instanceof HTMLInputElement && target.matches('.upload-cert-input')) {
            const listItem = target.closest('.participant-cert-item');
            if (listItem instanceof HTMLElement) {
                const participantIndex = parseInt(listItem.dataset.participantIndex, 10);
                
                if (!isNaN(participantIndex) && target.files && target.files.length > 0) {
                    const fileName = target.files[0].name;
                    session.participants[participantIndex].certificateFile = fileName;
                    
                    const fileTag = listItem.querySelector('.file-tag');
                    const uploadLabel = listItem.querySelector('.upload-cert-btn-label');
                    if(fileTag) fileTag.textContent = fileName;
                    if(uploadLabel) uploadLabel.firstChild.textContent = 'Ganti';
                }
            }
        }
    });

    modal?.addEventListener('click', e => {
        const target = e.target;
        if (target instanceof HTMLElement) {
            if (target.closest('.modal-close-btn') || target.closest('#close-cert-modal') || target.classList.contains('modal-overlay')) {
                modal.remove();
                renderApp(); 
            }
        }
    });
}


function showManageReportsModal(sessionId) {
    removeExistingModals();
    const session = allSessions.find(s => s.id === sessionId);
    if (!session) return;

    const renderParticipantList = () => {
        return session.participants.map((p, index) => `
            <li class="participant-cert-item" data-participant-index="${index}">
                <span class="participant-name">${p.name}</span>
                <div class="cert-status">
                    <span class="file-tag">${p.individualReportFile || 'Belum diupload'}</span>
                    <label class="upload-cert-btn-label">
                        ${p.individualReportFile ? 'Ganti' : 'Upload'}
                        <input type="file" class="upload-report-input" accept=".pdf" style="display: none;">
                    </label>
                </div>
            </li>
        `).join('');
    };

    const modalHTML = `
        <div class="modal-overlay" id="manage-reports-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h4>Unggah Laporan Individual: ${session.title}</h4>
                    <button class="modal-close-btn">&times;</button>
                </div>
                <div class="modal-body">
                    <p>Upload file laporan individual (PDF) untuk setiap peserta.</p>
                    <ul class="certificate-management-list">
                        ${renderParticipantList()}
                    </ul>
                </div>
                 <div class="modal-footer">
                    <button class="btn-secondary" id="close-report-modal">Selesai</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('manage-reports-modal');
    
    modal?.addEventListener('change', e => {
        const target = e.target;
        if (target instanceof HTMLInputElement && target.matches('.upload-report-input')) {
            const listItem = target.closest('.participant-cert-item');
            if (listItem instanceof HTMLElement) {
                const participantIndex = parseInt(listItem.dataset.participantIndex, 10);
                
                if (!isNaN(participantIndex) && target.files && target.files.length > 0) {
                    const fileName = target.files[0].name;
                    session.participants[participantIndex].individualReportFile = fileName;
                    
                    const fileTag = listItem.querySelector('.file-tag');
                    const uploadLabel = listItem.querySelector('.upload-cert-btn-label');
                    if(fileTag) fileTag.textContent = fileName;
                    if(uploadLabel) uploadLabel.firstChild.textContent = 'Ganti';
                }
            }
        }
    });

    modal?.addEventListener('click', e => {
        const target = e.target;
        if (target instanceof HTMLElement) {
            if (target.closest('.modal-close-btn') || target.closest('#close-report-modal') || target.classList.contains('modal-overlay')) {
                modal.remove();
                renderApp(); 
            }
        }
    });
}

/**
 * Gathers all session and participant data, flattens it, and exports it as a CSV file.
 */
function exportDataToExcel() {
    const headers = [
        'Session ID', 'Session Title', 'Session Date', 'Session Type', 'Session Company', 'Session Facilitator', 'Session Status',
        'Participant Name', 'Participant Company', 'Attendance', 'Pre-Test', 'Post-Test', 'Action Plan',
        'Mentoring 1 Status', 'Mentoring 1 Verbatim', 'Mentoring 1 Category', 'Mentoring 1 Score',
        'Mentoring 2 Status', 'Mentoring 2 Verbatim', 'Mentoring 2 Category', 'Mentoring 2 Score',
        'Final Exam Status', 'Final Exam Topic', 'Final Exam Scores (JSON)',
        'Certificate File', 'Individual Report File'
    ];

    const escapeCsvField = (field) => {
        if (field === null || field === undefined) {
            return '';
        }
        const stringField = String(field);
        if (/[",\n\r]/.test(stringField)) {
            return `"${stringField.replace(/"/g, '""')}"`;
        }
        return stringField;
    };

    const rows = [];
    allSessions.forEach(session => {
        if (session.participants.length > 0) {
            session.participants.forEach(p => {
                const row = [
                    session.id,
                    session.title,
                    session.date,
                    session.type,
                    session.company || '',
                    session.facilitator,
                    session.status,
                    p.name,
                    p.company,
                    p.attendance,
                    p.preTest,
                    p.postTest,
                    p.actionPlan,
                    p.postTrainingProgress.mentoring1.status,
                    p.postTrainingProgress.mentoring1.verbatim,
                    p.postTrainingProgress.mentoring1.category,
                    p.postTrainingProgress.mentoring1.score,
                    p.postTrainingProgress.mentoring2.status,
                    p.postTrainingProgress.mentoring2.verbatim,
                    p.postTrainingProgress.mentoring2.category,
                    p.postTrainingProgress.mentoring2.score,
                    p.postTrainingProgress.finalExam.status,
                    p.postTrainingProgress.finalExam.topic || '',
                    JSON.stringify(p.postTrainingProgress.finalExam.scores),
                    p.certificateFile || '',
                    p.individualReportFile || ''
                ];
                rows.push(row.map(escapeCsvField).join(','));
            });
        } else {
             const row = [
                session.id, session.title, session.date, session.type, session.company || '', session.facilitator, session.status,
                '(No Participants)', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''
            ];
            rows.push(row.map(escapeCsvField).join(','));
        }
    });

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' }); // Add BOM for Excel compatibility
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        const date = new Date().toISOString().split('T')[0];
        link.setAttribute("href", url);
        link.setAttribute("download", `L&D_HUB_Export_${date}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}


// --- EVENT LISTENERS ---

if (app) {
  renderApp();

  app.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    
    // Admin actions
    if (target.closest('#create-session-btn')) {
        showCreateSessionModal();
        return;
    }
    const exportBtn = target.closest('#export-data-btn');
    if (exportBtn) {
        exportDataToExcel();
        return;
    }

    const adminSessionLink = target.closest('.admin-session-link');
    if (adminSessionLink instanceof HTMLElement) {
        const sessionId = parseInt(adminSessionLink.dataset.sessionId, 10);
        showManageAssessmentsModal(sessionId);
        return;
    }
    const manageCertificatesBtn = target.closest('.manage-certificates-btn');
    if (manageCertificatesBtn instanceof HTMLElement) {
        const sessionId = parseInt(manageCertificatesBtn.dataset.sessionId, 10);
        showManageCertificatesModal(sessionId);
        return;
    }
    const manageReportsBtn = target.closest('.manage-reports-btn');
    if (manageReportsBtn instanceof HTMLElement) {
        const sessionId = parseInt(manageReportsBtn.dataset.sessionId, 10);
        showManageReportsModal(sessionId);
        return;
    }


    // Facilitator actions
    const manageButton = target.closest('.manage-participants-btn');
    if (manageButton instanceof HTMLElement) {
      const sessionId = parseInt(manageButton.dataset.sessionId, 10);
      showManageParticipantsModal(sessionId);
      return;
    }

    const viewAssessmentsButton = target.closest('.view-assessments-btn');
    if (viewAssessmentsButton instanceof HTMLElement) {
        const sessionId = parseInt(viewAssessmentsButton.dataset.sessionId, 10);
        showViewAssessmentsModal(sessionId);
        return;
    }
    
    const uploadButton = target.closest('.upload-material-btn');
    if (uploadButton instanceof HTMLElement) {
        const sessionId = parseInt(uploadButton.dataset.sessionId, 10);
        showUploadModal(sessionId);
        return;
    }

    const detailsLink = target.closest('.session-details-link');
    if (detailsLink instanceof HTMLElement) {
      const sessionId = parseInt(detailsLink.dataset.sessionId, 10);
      showDetailsModal(sessionId);
      return;
    }
    
    // Participant actions
    const progressButton = target.closest('.view-progress-btn');
    if (progressButton instanceof HTMLElement) {
        const sessionId = parseInt(progressButton.dataset.sessionId, 10);
        showParticipantProgressModal(sessionId);
        return;
    }

    const downloadCertButton = target.closest('.download-certificate-btn');
    if (downloadCertButton instanceof HTMLElement) {
        alert(`Simulasi download sertifikat: ${downloadCertButton.dataset.filename}`);
        return;
    }
    
    // Client PIC actions
    const downloadReportButton = target.closest('.download-report-btn');
    if (downloadReportButton instanceof HTMLElement) {
        alert(`Simulasi download laporan: ${downloadReportButton.dataset.filename}`);
        return;
    }

    const scheduleButton = target.closest('.schedule-btn');
    if (scheduleButton instanceof HTMLAnchorElement) {
        event.preventDefault();
        const sessionId = parseInt(scheduleButton.dataset.sessionId, 10);
        const participantName = scheduleButton.dataset.participantName;
        const action = scheduleButton.dataset.action;
        
        const session = allSessions.find(s => s.id === sessionId);
        const participant = session?.participants.find(p => p.name === participantName);

        if(participant && action) {
            if(action === 'schedule-mentoring-1') participant.postTrainingProgress.mentoring1.status = 'Terjadwal';
            if(action === 'schedule-mentoring-2') participant.postTrainingProgress.mentoring2.status = 'Terjadwal';
            if(action === 'schedule-final-exam') participant.postTrainingProgress.finalExam.status = 'Terjadwal';
            window.open(scheduleButton.href, '_blank');
            renderApp();
        }
    }
  });
  
  viewSwitcherContainer?.addEventListener('click', (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.matches('.switcher-btn')) {
          const role = target.dataset.role;
          if (role) {
              switchUser(role);
          }
      }
  });
}