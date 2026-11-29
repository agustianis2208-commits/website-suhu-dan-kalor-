
const content = document.getElementById("appContent");
const pageCrumb = document.getElementById("pageCrumb");

const phases = [
    {
        title: "Orientasi peserta didik pada masalah",
        description: "Mengamati fenomena kontekstual dan mengidentifikasi masalah."
    },
    {
        title: "Mengorganisasikan peserta didik untuk belajar",
        description: "Membentuk kelompok, merumuskan masalah, dan menyusun hipotesis."
    },
    {
        title: "Membimbing penyelidikan individual maupun kelompok",
        description: "Mengumpulkan informasi, mempelajari konsep, dan melakukan penyelidikan."
    },
    {
        title: "Mengembangkan dan menyajikan hasil karya",
        description: "Menyusun hasil penyelidikan dan mempresentasikan hasil diskusi."
    },
    {
        title: "Menganalisis dan mengevaluasi proses pemecahan masalah",
        description: "Mengevaluasi hasil penyelidikan dan menyusun kesimpulan."
    }
];

const pageNames = {
    home: "BERANDA",
    guide: "PETUNJUK PENGGUNAAN",
    meeting1: "PERTEMUAN 1",
    meeting2: "PERTEMUAN 2",
    meeting3: "PERTEMUAN 3",
    evaluation: "EVALUASI AKHIR BAB"
};

// BERANDA
function renderHome() {

    return `
        <section class="hero">

            <div class="eyebrow">
                MEDIA PEMBELAJARAN INTERAKTIF · FISIKA KELAS XI
            </div>

            <h1>
                Memahami Suhu dan Kalor
                melalui Permasalahan Nyata
            </h1>

            <p>
                Amati fenomena di sekitar, lakukan penyelidikan,
                diskusikan temuan, dan gunakan konsep fisika
                untuk menjelaskan berbagai peristiwa.
            </p>

            <div class="hero-actions">

                <button class="btn btn-light" data-page="meeting1">
                    Mulai Pembelajaran →
                </button>

                <button class="btn btn-outline" data-page="guide">
                    Petunjuk Penggunaan
                </button>

            </div>

        </section>

        <section class="stats-grid">

            <div class="stat-card">
                <div class="stat-label">JUMLAH PERTEMUAN</div>
                <div class="stat-value">03</div>
                <div class="stat-foot">Sesuai modul ajar eksperimen</div>
            </div>

            <div class="stat-card">
                <div class="stat-label">ALOKASI WAKTU</div>
                <div class="stat-value">6 JP</div>
                <div class="stat-foot">Setiap pertemuan 2 × 45 menit</div>
            </div>

            <div class="stat-card">
                <div class="stat-label">MODEL PEMBELAJARAN</div>
                <div class="stat-value">PBL</div>
                <div class="stat-foot">Lima tahapan pembelajaran</div>
            </div>

        </section>

        <div class="section-heading">

            <div>
                <div class="eyebrow">ALUR PEMBELAJARAN</div>
                <h2>Tiga Pertemuan Pembelajaran</h2>
            </div>

            <p>Pilih pertemuan untuk memulai.</p>

        </div>

        <section class="meeting-grid">

            ${Object.entries(window.meetingData).map(([key, item]) => `

                <article class="meeting-card">

                    <div class="card-top">

                        <span class="card-number">
                            PERTEMUAN ${item.number}
                        </span>

                        <span class="card-tag">
                            ${item.duration}
                        </span>

                    </div>

                    <h3>${item.title}</h3>

                    <p>${item.summary}</p>

                    <div class="card-meta">

                        <span>5 Tahapan PBL</span>

                        <button class="text-link" data-page="${key}">
                            Buka Pertemuan →
                        </button>

                    </div>

                </article>

            `).join("")}

        </section>

        <div class="info-strip">

            <span class="info-symbol">✦</span>

            <div>
                <strong>
                    Belajar dengan Problem Based Learning
                </strong>

                <p>
                    Setiap pertemuan dimulai dari masalah kontekstual,
                    dilanjutkan penyelidikan, penyajian hasil,
                    dan evaluasi proses pemecahan masalah.
                </p>
            </div>

        </div>
    `;
}


// PETUNJUK PENGGUNAAN
function renderGuide() {

    return `
        <div class="page-intro">

            <div class="eyebrow">PANDUAN BELAJAR</div>

            <h1>Petunjuk Penggunaan Website</h1>

            <p class="lead">
                Ikuti alur pembelajaran secara berurutan.
                Gunakan materi, simulasi, dan E-LKPD sesuai
                arahan guru selama kegiatan berlangsung.
            </p>

        </div>

        <div class="two-column">

            <section class="panel">

                <div class="panel-heading">
                    <span class="panel-icon">01</span>
                    <h2>Alur Penggunaan</h2>
                </div>

                <ul class="topic-list">

                    <li>Buka menu pertemuan sesuai arahan guru.</li>

                    <li>Baca masalah kontekstual pada tahap orientasi.</li>

                    <li>Diskusikan masalah dan hipotesis bersama kelompok.</li>

                    <li>Pelajari materi dan gunakan simulasi.</li>

                    <li>Kerjakan E-LKPD dan sajikan hasil diskusi.</li>

                    <li>Ikuti refleksi dan kuis sesuai instruksi guru.</li>

                </ul>

            </section>

            <section class="panel">

                <div class="panel-heading">
                    <span class="panel-icon">02</span>
                    <h2>Perangkat Pembelajaran</h2>
                </div>

                <p class="muted small">
                    Website dirancang untuk digunakan melalui
                    laptop maupun smartphone dengan browser modern.
                </p>

                <div class="placeholder-box">
                    <strong>Catatan Pembelajaran</strong><br>
                    Siapkan perangkat, alat tulis, dan ikuti
                    pembagian kelompok dari guru.
                </div>

            </section>

        </div>

        <div class="section-heading">
            <div>
                <div class="eyebrow">MODEL PEMBELAJARAN</div>
                <h2>Lima Sintaks PBL</h2>
            </div>
        </div>

        <section class="phase-list">

            ${phases.map((phase, i) => `

                <article class="phase-card">

                    <span class="phase-index">
                        0${i + 1}
                    </span>

                    <div>

                        <strong>${phase.title}</strong>

                        <p>${phase.description}</p>

                    </div>

                </article>

            `).join("")}

        </section>
    `;
}


// HALAMAN PERTEMUAN
function renderMeeting(key) {
    const item = window.meetingData[key];

    // Halaman khusus Pertemuan 1
    if (
        key === "meeting1" &&
        typeof window.renderMeeting1Page === "function"
    ) {
        return window.renderMeeting1Page(item);
    }
// Halaman khusus Pertemuan 2
if (
    key === "meeting2" &&
    typeof window.renderMeeting2Page === "function"
) {
    return window.renderMeeting2Page(item);
}
// Halaman khusus Pertemuan 3
if (
    key === "meeting3" &&
    typeof window.renderMeeting3Page === "function"
) {
    return window.renderMeeting3Page(item);
}
    // Kode renderMeeting lama tetap dilanjutkan di bawah sini

    return `
        <div class="page-intro">

            <div class="eyebrow">
                KEGIATAN BELAJAR · PERTEMUAN ${item.number}
            </div>

            <h1>${item.title}</h1>

            <p class="lead">${item.summary}</p>

            <div style="margin-top:15px">

                <span class="pill">${item.duration}</span>

                <span class="pill">Problem Based Learning</span>

            </div>

        </div>

        <div class="two-column">

            <section class="panel">

                <div class="panel-heading">
                    <span class="panel-icon">◎</span>
                    <h2>Topik Pembelajaran</h2>
                </div>

                <ul class="topic-list">

                    ${item.topics.map(topic => `
                        <li>${topic}</li>
                    `).join("")}

                </ul>

            </section>

            <section class="panel">

                <div class="panel-heading">
                    <span class="panel-icon">?</span>
                    <h2>Masalah Kontekstual</h2>
                </div>

                <p class="muted small">
                    ${item.problem}
                </p>

                <div class="placeholder-box">
                    <strong>Pertanyaan Awal</strong><br>
                    Apa yang sudah kamu ketahui?
                    Informasi apa yang perlu dicari untuk
                    menjawab permasalahan tersebut?
                </div>

            </section>

        </div>

        <div class="section-heading">

            <div>
                <div class="eyebrow">SINTAKS PEMBELAJARAN</div>
                <h2>Lima Tahapan PBL</h2>
            </div>

            <p>Ikuti secara berurutan bersama kelompok.</p>

        </div>

        <section class="phase-list">

            ${phases.map((phase, i) => `

                <article class="phase-card">

                    <span class="phase-index">
                        0${i + 1}
                    </span>

                    <div>

                        <strong>${phase.title}</strong>

                        <p>${item.activities[i]}</p>

                    </div>

                </article>

            `).join("")}

        </section>

        <div class="section-heading">
            <div>
                <div class="eyebrow">SUMBER PEMBELAJARAN</div>
                <h2>Aktivitas dan Media</h2>
            </div>
        </div>

        <section class="panel">

            <ul class="topic-list">

                ${item.resources.map(resource => `
                    <li>${resource}</li>
                `).join("")}

            </ul>

            <div class="placeholder-box" style="margin-top:17px">

                <strong>Pengembangan Materi</strong><br>

                Bagian ini akan dilengkapi dengan materi
                pembelajaran, ilustrasi, video, simulasi,
                E-LKPD, dan kuis sesuai modul ajar
                pertemuan ${item.number}.

            </div>

        </section>

        ${item.evaluation ? `

            <div class="info-strip">

                <span class="info-symbol">✓</span>

                <div>

                    <strong>Evaluasi Akhir Bab</strong>

                    <p>
                        Kerjakan evaluasi akhir bab setelah
                        menyelesaikan seluruh materi Suhu dan Kalor.
                        Posttest penelitian dilaksanakan secara terpisah.
                    </p>

                    <button class="btn" data-page="evaluation">
                        Buka Evaluasi →
                    </button>

                </div>

            </div>

        ` : ""}

    `;
}

// EVALUASI AKHIR BAB
function renderEvaluation() {
    if (typeof window.renderEvaluationPage === "function") {
        return window.renderEvaluationPage();
    }

    return `
        <section class="panel">
            <h2>Evaluasi belum tersedia</h2>
            <p>Periksa pemanggilan file evaluation-page.js.</p>
        </section>
    `;
}

// NAVIGASI HALAMAN
window.renderPage = function(page) {

    const pages = {
        home: renderHome,
        guide: renderGuide,
        meeting1: () => renderMeeting("meeting1"),
        meeting2: () => renderMeeting("meeting2"),
        meeting3: () => renderMeeting("meeting3"),
    evaluation: renderEvaluation
    };
    content.innerHTML = (pages[page] || renderHome)();

// Inisialisasi halaman pertemuan
if (page === "meeting1") {
    if (typeof window.initMeeting1Page === "function") {
        window.initMeeting1Page();
    }
}

if (page === "meeting2") {
    if (typeof window.initMeeting2Page === "function") {
        window.initMeeting2Page();
    }
}

if (page === "meeting3") {
    if (typeof window.initMeeting3Page === "function") {
        window.initMeeting3Page();
    }
}

if (page === "evaluation") {
    if (typeof window.initEvaluationPage === "function") {
        window.initEvaluationPage();
    }
}
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};
// Inisialisasi Evaluasi Akhir Bab
if (page === "evaluation") {
    if (typeof window.initEvaluationPage === "function") {
        window.initEvaluationPage();
    }
}


// TAMPILAN AWAL
document.addEventListener("DOMContentLoaded", () => {

    window.renderPage("home");

});
