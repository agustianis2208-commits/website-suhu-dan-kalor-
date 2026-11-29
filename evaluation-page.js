/* =========================================================
   EVALUASI AKHIR BAB
   LATIHAN MANDIRI - BUKAN INSTRUMEN PENELITIAN
========================================================= */

const evaluationQuestions = [
    {
        topic: "Suhu dan Termometer",
        question: "Suhu suatu benda menunjukkan ukuran ....",
        options: [
            "jumlah kalor yang dimiliki benda",
            "derajat panas atau dingin suatu benda",
            "massa partikel dalam benda",
            "energi potensial seluruh partikel",
            "volume benda pada keadaan tertentu"
        ],
        answer: 1,
        explanation: "Suhu merupakan ukuran derajat panas atau dingin suatu benda dan berkaitan dengan energi kinetik rata-rata partikel."
    },
    {
        topic: "Skala Termometer",
        question: "Suhu suatu benda adalah 40°C. Jika dinyatakan dalam skala Fahrenheit, nilainya adalah ....",
        options: ["72°F", "86°F", "96°F", "104°F", "112°F"],
        answer: 3,
        explanation: "Konversi Fahrenheit: F = (9/5 × C) + 32. Jadi F = (9/5 × 40) + 32 = 104°F."
    },
    {
        topic: "Pemuaian",
        question: "Rel kereta api diberi celah pada sambungannya. Tujuan utama pemberian celah tersebut adalah ....",
        options: [
            "mengurangi massa rel",
            "mempercepat pendinginan rel",
            "memberi ruang ketika rel memuai akibat kenaikan suhu",
            "mengurangi gaya gravitasi pada rel",
            "meningkatkan konduktivitas rel"
        ],
        answer: 2,
        explanation: "Logam memuai ketika suhu meningkat. Celah memberi ruang agar rel tidak saling menekan dan melengkung."
    },
    {
        topic: "Pemuaian Panjang",
        question: "Batang logam panjangnya 2 m memiliki koefisien muai panjang 0,000012/°C. Jika suhu naik 50°C, pertambahan panjang batang adalah ....",
        options: ["0,12 mm", "0,6 mm", "1,2 mm", "6 mm", "12 mm"],
        answer: 2,
        explanation: "ΔL = L₀ × α × ΔT = 2 × 0,000012 × 50 = 0,0012 m = 1,2 mm."
    },
    {
        topic: "Kalor dan Kalor Jenis",
        question: "Dua benda bermassa sama menerima kalor yang sama. Benda A mengalami kenaikan suhu lebih besar daripada benda B. Hal ini menunjukkan bahwa ....",
        options: [
            "kalor jenis A lebih besar daripada B",
            "kalor jenis A lebih kecil daripada B",
            "massa A lebih besar daripada B",
            "suhu awal A pasti lebih tinggi",
            "benda B tidak menyerap kalor"
        ],
        answer: 1,
        explanation: "Berdasarkan Q = m c ΔT, untuk kalor dan massa yang sama, kenaikan suhu lebih besar menunjukkan kalor jenis lebih kecil."
    },
    {
        topic: "Kalor",
        question: "Air bermassa 0,5 kg dipanaskan dari 25°C menjadi 45°C. Jika kalor jenis air 4.200 J/kg°C, kalor yang diperlukan adalah ....",
        options: ["21.000 J", "32.000 J", "42.000 J", "52.500 J", "84.000 J"],
        answer: 2,
        explanation: "Q = m c ΔT = 0,5 × 4.200 × 20 = 42.000 J."
    },
    {
        topic: "Perubahan Wujud",
        question: "Ketika es sedang melebur pada tekanan normal, suhu es dan air yang terbentuk tetap. Kalor yang diberikan digunakan untuk ....",
        options: [
            "menaikkan suhu es",
            "menurunkan energi dalam",
            "mengubah wujud zat",
            "mengurangi massa zat",
            "menghentikan gerak partikel"
        ],
        answer: 2,
        explanation: "Saat perubahan wujud, kalor digunakan sebagai kalor laten untuk mengubah susunan atau ikatan antarpartikel, bukan menaikkan suhu."
    },
    {
        topic: "Kalor Laten",
        question: "Sebanyak 0,2 kg es melebur seluruhnya pada suhu leburnya. Jika kalor lebur es 336.000 J/kg, kalor yang diperlukan adalah ....",
        options: ["33.600 J", "50.400 J", "67.200 J", "84.000 J", "112.000 J"],
        answer: 2,
        explanation: "Q = mL = 0,2 × 336.000 = 67.200 J."
    },
    {
        topic: "Asas Black",
        question: "Air panas dicampurkan dengan air dingin di dalam wadah terisolasi. Pernyataan yang sesuai dengan Asas Black adalah ....",
        options: [
            "kalor yang dilepas air panas lebih kecil daripada kalor yang diterima air dingin",
            "kalor yang dilepas air panas sama dengan kalor yang diterima air dingin",
            "suhu akhir selalu sama dengan suhu air panas",
            "massa air panas selalu lebih besar",
            "kalor hanya berpindah jika massa kedua air sama"
        ],
        answer: 1,
        explanation: "Dalam sistem terisolasi, jumlah kalor yang dilepas benda bersuhu lebih tinggi sama dengan jumlah kalor yang diterima benda bersuhu lebih rendah."
    },
    {
        topic: "Asas Black",
        question: "Air panas bersuhu 80°C dicampurkan dengan air dingin bersuhu 20°C dalam wadah terisolasi. Jika massa dan jenis kedua air sama, suhu akhir campuran adalah ....",
        options: ["20°C", "30°C", "40°C", "50°C", "60°C"],
        answer: 3,
        explanation: "Karena massa dan kalor jenis sama, suhu akhir adalah rata-rata suhu awal: (80 + 20)/2 = 50°C."
    },
    {
        topic: "Konduksi",
        question: "Ujung batang logam dipanaskan, kemudian ujung lainnya menjadi panas. Peristiwa tersebut merupakan konduksi karena ....",
        options: [
            "partikel logam berpindah dari ujung panas ke ujung dingin",
            "kalor berpindah tanpa perpindahan zat secara keseluruhan",
            "kalor berpindah melalui gelombang elektromagnetik",
            "terjadi aliran fluida di dalam logam",
            "massa logam berpindah ke ujung lainnya"
        ],
        answer: 1,
        explanation: "Konduksi merupakan perpindahan kalor melalui suatu zat tanpa perpindahan partikel zat secara keseluruhan."
    },
    {
        topic: "Laju Konduksi",
        question: "Sebuah dinding memiliki konduktivitas termal tetap. Jika luas penampang dinding diperbesar dua kali, sedangkan faktor lain tetap, laju konduksi kalor akan ....",
        options: [
            "menjadi setengahnya",
            "tetap",
            "menjadi dua kali",
            "menjadi empat kali",
            "menjadi nol"
        ],
        answer: 2,
        explanation: "Dari H = kAΔT/Δx, laju konduksi berbanding lurus dengan luas penampang. Jika luas menjadi dua kali, laju kalor juga menjadi dua kali."
    },
    {
        topic: "Konveksi",
        question: "Air dalam panci dipanaskan dari bagian bawah. Air yang lebih panas bergerak naik karena ....",
        options: [
            "massa jenisnya bertambah",
            "massa jenisnya berkurang",
            "suhunya selalu lebih rendah",
            "tekanan atmosfer bertambah",
            "kalor berubah menjadi massa"
        ],
        answer: 1,
        explanation: "Air yang dipanaskan umumnya memuai sehingga massa jenisnya berkurang dan bergerak naik. Air yang lebih dingin dan lebih rapat bergerak turun."
    },
    {
        topic: "Radiasi",
        question: "Panas Matahari dapat sampai ke Bumi meskipun ruang antara Matahari dan Bumi sebagian besar hampa. Perpindahan kalor tersebut terjadi melalui ....",
        options: [
            "konduksi",
            "konveksi",
            "radiasi",
            "pemuaian",
            "evaporasi"
        ],
        answer: 2,
        explanation: "Radiasi adalah perpindahan energi melalui gelombang elektromagnetik dan tidak memerlukan medium perantara."
    },
    {
        topic: "Penerapan Perpindahan Kalor",
        question: "Jaket tebal membantu menjaga tubuh tetap hangat terutama karena ....",
        options: [
            "jaket menghasilkan energi kalor sendiri",
            "jaket menaikkan suhu lingkungan",
            "jaket menghambat perpindahan kalor dari tubuh ke lingkungan",
            "jaket mengubah kalor menjadi massa",
            "jaket membuat suhu tubuh selalu meningkat"
        ],
        answer: 2,
        explanation: "Jaket berfungsi sebagai isolator yang menghambat perpindahan kalor dari tubuh ke lingkungan. Jaket tidak menghasilkan kalor sendiri."
    }
];


/* =========================================================
   RENDER HALAMAN EVALUASI
========================================================= */

window.renderEvaluationPage = function () {
    return `
        <div class="page-intro evaluation-intro">
            <div class="eyebrow">LATIHAN MANDIRI · SUHU DAN KALOR</div>
            <h1>Evaluasi Akhir Bab</h1>
            <p class="lead">
                Uji pemahamanmu setelah mempelajari seluruh materi
                pada pertemuan 1, 2, dan 3.
            </p>
        </div>

        <section class="panel evaluation-instructions">
            <div class="panel-heading">
                <span class="panel-icon">✓</span>
                <h2>Petunjuk Pengerjaan</h2>
            </div>
            <ul class="topic-list">
                <li>Kerjakan 15 soal pilihan ganda berikut secara mandiri.</li>
                <li>Pilih satu jawaban yang paling tepat dari opsi A–E.</li>
                <li>Pastikan seluruh soal sudah dijawab sebelum mengumpulkan.</li>
                <li>Setiap jawaban benar bernilai 1 dan jawaban salah bernilai 0.</li>
                <li>Pembahasan akan ditampilkan setelah jawaban dikumpulkan.</li>
            </ul>
            <div class="evaluation-notice">
                <strong>Catatan:</strong> Ini adalah evaluasi latihan mandiri,
                bukan instrumen pretest atau posttest penelitian.
            </div>
        </section>

        <div class="evaluation-progress">
            <div>
                <strong>Progres pengerjaan</strong>
                <span id="evaluation-progress-text">0 dari 15 soal dijawab</span>
            </div>
            <div class="evaluation-progress-track">
                <div id="evaluation-progress-fill"></div>
            </div>
        </div>

        <form id="evaluation-form">
            <div id="evaluation-question-list"></div>

            <div class="evaluation-submit-area">
                <p id="evaluation-unanswered">
                    Pastikan semua soal telah dijawab.
                </p>
                <button type="submit" class="btn evaluation-submit-button">
                    Kumpulkan Jawaban
                </button>
            </div>
        </form>

        <section id="evaluation-result" class="evaluation-result" hidden>
        </section>
    `;
};


/* =========================================================
   INISIALISASI DAN PENILAIAN
========================================================= */

window.initEvaluationPage = function () {
    const questionList = document.getElementById("evaluation-question-list");
    const form = document.getElementById("evaluation-form");

    if (!questionList || !form) return;

    let submitted = false;

    questionList.innerHTML = evaluationQuestions.map((item, index) => `
        <article class="evaluation-question" id="evaluation-question-${index}">
            <div class="evaluation-question-top">
                <span>SOAL ${String(index + 1).padStart(2, "0")}</span>
                <span>${item.topic}</span>
            </div>

            <h3>${item.question}</h3>

            <div class="evaluation-options">
                ${item.options.map((option, optionIndex) => `
                    <label class="evaluation-option">
                        <input
                            type="radio"
                            name="question-${index}"
                            value="${optionIndex}"
                        >
                        <span class="evaluation-option-letter">
                            ${String.fromCharCode(65 + optionIndex)}
                        </span>
                        <span class="evaluation-option-text">${option}</span>
                    </label>
                `).join("")}
            </div>

            <div class="evaluation-explanation" id="evaluation-explanation-${index}" hidden></div>
        </article>
    `).join("");


    /* PROGRES JAWABAN */

    const progressText = document.getElementById("evaluation-progress-text");
    const progressFill = document.getElementById("evaluation-progress-fill");
    const unansweredText = document.getElementById("evaluation-unanswered");

    function updateProgress() {
        const answered = evaluationQuestions.filter((_, index) =>
            form.querySelector(`input[name="question-${index}"]:checked`)
        ).length;

        progressText.textContent =
            `${answered} dari ${evaluationQuestions.length} soal dijawab`;

        progressFill.style.width =
            `${(answered / evaluationQuestions.length) * 100}%`;

        unansweredText.textContent =
            answered === evaluationQuestions.length
                ? "Semua soal sudah dijawab. Silakan kumpulkan."
                : `Masih ada ${evaluationQuestions.length - answered} soal yang belum dijawab.`;
    }

    form.addEventListener("change", (event) => {
        if (submitted || event.target.type !== "radio") return;
        updateProgress();
    });


    /* KUMPULKAN DAN NILAI */

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        if (submitted) return;

        const unanswered = evaluationQuestions.filter((_, index) =>
            !form.querySelector(`input[name="question-${index}"]:checked`)
        ).length;

        if (unanswered > 0) {
            unansweredText.textContent =
                `Masih ada ${unanswered} soal yang belum dijawab. Lengkapi dahulu.`;
            unansweredText.style.color = "#c45b48";
            return;
        }

        let score = 0;
        let correctCount = 0;

        evaluationQuestions.forEach((item, index) => {
            const selected = Number(
                form.querySelector(`input[name="question-${index}"]:checked`).value
            );

            const isCorrect = selected === item.answer;

            if (isCorrect) {
                correctCount++;
                score++;
            }

            const questionElement =
                document.getElementById(`evaluation-question-${index}`);

            const optionLabels =
                questionElement.querySelectorAll(".evaluation-option");

            optionLabels.forEach((label, optionIndex) => {
                label.classList.add("evaluation-locked");

                if (optionIndex === item.answer) {
                    label.classList.add("evaluation-correct");
                } else if (optionIndex === selected && !isCorrect) {
                    label.classList.add("evaluation-incorrect");
                }

                label.querySelector("input").disabled = true;
            });

            const explanation =
                document.getElementById(`evaluation-explanation-${index}`);

            explanation.hidden = false;
            explanation.className =
                `evaluation-explanation ${isCorrect ? "is-correct" : "is-incorrect"}`;

            explanation.innerHTML = `
                <strong>${isCorrect ? "✓ Jawaban benar" : "✗ Jawaban belum tepat"}</strong>
                <p><b>Jawaban benar: ${String.fromCharCode(65 + item.answer)}.</b>
                ${item.options[item.answer]}</p>
                <p>${item.explanation}</p>
            `;
        });

        const finalScore = Math.round(
            (correctCount / evaluationQuestions.length) * 100
        );

        let category = "";
        let message = "";

        if (finalScore >= 90) {
            category = "Sangat Baik";
            message = "Pemahamanmu terhadap materi Suhu dan Kalor sangat baik. Pertahankan!";
        } else if (finalScore >= 80) {
            category = "Baik";
            message = "Pemahamanmu sudah baik. Pelajari kembali beberapa konsep yang belum tepat.";
        } else if (finalScore >= 70) {
            category = "Cukup";
            message = "Kamu sudah memahami sebagian besar materi. Ayo perkuat kembali konsep yang masih sulit.";
        } else {
            category = "Perlu Belajar Kembali";
            message = "Pelajari kembali materi pada pertemuan 1, 2, dan 3, kemudian coba latihan lagi.";
        }

        const result = document.getElementById("evaluation-result");

        result.hidden = false;
        result.innerHTML = `
            <div class="evaluation-score-card">
                <span class="eyebrow">HASIL EVALUASI LATIHAN</span>
                <div class="evaluation-score-number">${finalScore}</div>
                <h2>${category}</h2>
                <p>${message}</p>

                <div class="evaluation-score-details">
                    <div>
                        <strong>${correctCount}</strong>
                        <span>Jawaban benar</span>
                    </div>
                    <div>
                        <strong>${evaluationQuestions.length - correctCount}</strong>
                        <span>Jawaban salah</span>
                    </div>
                    <div>
                        <strong>${evaluationQuestions.length}</strong>
                        <span>Total soal</span>
                    </div>
                </div>
            </div>

            <div class="evaluation-review-note">
                <strong>Pelajari pembahasan di atas.</strong>
                <p>
                    Periksa jawaban yang belum tepat dan buka kembali
                    materi pertemuan terkait untuk memperkuat pemahaman.
                </p>
            </div>

            <button type="button" class="btn" id="evaluation-retry">
                Ulangi Evaluasi
            </button>
        `;

        submitted = true;

        form.querySelectorAll("input").forEach(input => {
            input.disabled = true;
        });

        form.querySelector(".evaluation-submit-area").hidden = true;

        result.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        const retryButton = document.getElementById("evaluation-retry");

        retryButton.addEventListener("click", () => {
            window.renderPage("evaluation");
        });
    });

    updateProgress();
};