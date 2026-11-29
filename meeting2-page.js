/* =========================================================
   PERTEMUAN 2
   KALOR, PERUBAHAN WUJUD, DAN ASAS BLACK
   Berbasis Problem Based Learning
========================================================= */

window.renderMeeting2Page = function () {
    return `
    <div class="meeting-page meeting2-page">

        <!-- HEADER -->
        <section class="meeting-hero m2-hero">
            <div class="meeting-hero-content">
                <span class="meeting-label">PERTEMUAN 02 · FISIKA KELAS XI</span>
                <h1>Kalor, Perubahan Wujud, dan Asas Black</h1>
                <p>
                    Selidiki bagaimana kalor memengaruhi perubahan suhu,
                    perubahan wujud zat, dan kesetimbangan termal.
                </p>
                <div class="meeting-meta">
                    <span>⏱ 2 × 45 Menit</span>
                    <span>🔬 Problem Based Learning</span>
                </div>
            </div>
        </section>

        <!-- TUJUAN PEMBELAJARAN -->
        <section class="m2-section">
            <div class="m2-section-heading">
                <span class="m2-number">01</span>
                <div>
                    <h2>Tujuan Pembelajaran</h2>
                    <p>Kompetensi yang akan dicapai</p>
                </div>
            </div>

            <div class="m2-objective-grid">
                <article class="m2-objective-card">
                    <span>01</span>
                    <h3>Kalor Jenis</h3>
                    <p>
                        Menganalisis hubungan kalor jenis, massa,
                        energi kalor, dan perubahan suhu.
                    </p>
                </article>

                <article class="m2-objective-card">
                    <span>02</span>
                    <h3>Kalor Laten</h3>
                    <p>
                        Menganalisis grafik hubungan kalor dan massa
                        untuk menentukan kalor lebur zat.
                    </p>
                </article>

                <article class="m2-objective-card">
                    <span>03</span>
                    <h3>Asas Black</h3>
                    <p>
                        Menerapkan Asas Black untuk menganalisis
                        pencampuran zat dan kondisi akhir es.
                    </p>
                </article>
            </div>
        </section>

        <!-- NAVIGASI TAHAP PBL -->
        <nav class="m2-stage-nav">
            <a href="#m2-stage1">01. Orientasi</a>
            <a href="#m2-stage2">02. Organisasi</a>
            <a href="#m2-stage3">03. Penyelidikan</a>
            <a href="#m2-stage4">04. Hasil Karya</a>
            <a href="#m2-stage5">05. Evaluasi</a>
        </nav>

        <!-- TAHAP 1 -->
        <section class="m2-section m2-pbl-section" id="m2-stage1">
            <div class="m2-section-heading">
                <span class="m2-number">02</span>
                <div>
                    <span class="m2-stage-label">TAHAP 1 · PBL</span>
                    <h2>Orientasi Peserta Didik pada Masalah</h2>
                    <p>Amati fenomena berikut dan temukan permasalahannya.</p>
                </div>
            </div>

            <div class="m2-problem-card">
                <div class="m2-problem-icon">🔥</div>
                <div>
                    <span class="m2-small-label">KASUS 1 · KALOR JENIS</span>
                    <h3>Mengapa minyak lebih cepat panas daripada air?</h3>
                    <p>
                        Dua wadah berisi air dan minyak goreng dengan massa
                        yang sama dipanaskan menggunakan nyala api kompor
                        yang identik. Setelah beberapa saat, suhu minyak
                        meningkat lebih cepat dibandingkan air.
                    </p>
                    <p>
                        Padahal, keduanya menerima pemanasan dalam kondisi
                        yang sama. Mengapa kenaikan suhu kedua zat berbeda?
                    </p>
                </div>
            </div>

            <div class="m2-phenomenon-visual">
                <div class="m2-heating-item">
                    <div class="m2-beaker m2-water">
                        <div class="m2-liquid"></div>
                    </div>
                    <strong>Air</strong>
                    <span>Kalor jenis tinggi</span>
                </div>

                <div class="m2-heating-item">
                    <div class="m2-beaker m2-oil">
                        <div class="m2-liquid"></div>
                    </div>
                    <strong>Minyak</strong>
                    <span>Kalor jenis lebih rendah</span>
                </div>
            </div>

            <div class="m2-problem-card m2-ice-problem">
                <div class="m2-problem-icon">🧊</div>
                <div>
                    <span class="m2-small-label">KASUS 2 · ASAS BLACK</span>
                    <h3>Apakah seluruh es akan mencair?</h3>
                    <p>
                        Di laboratorium, 100 gram es bersuhu −10°C
                        dimasukkan ke dalam 190,48 gram air hangat
                        bersuhu 50°C. Keduanya diaduk hingga mencapai
                        kesetimbangan termal.
                    </p>
                    <p>
                        Apakah seluruh es mencair atau masih terdapat
                        es yang tersisa? Bagaimana cara membuktikannya
                        melalui perhitungan fisika?
                    </p>
                </div>
            </div>

            <div class="m2-data-table">
                <h3>Data kasus pencampuran es dan air</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Besaran</th>
                            <th>Nilai</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Massa es</td><td>100 gram</td></tr>
                        <tr><td>Suhu awal es</td><td>−10°C</td></tr>
                        <tr><td>Massa air hangat</td><td>190,48 gram</td></tr>
                        <tr><td>Suhu awal air</td><td>50°C</td></tr>
                        <tr><td>Kalor jenis es</td><td>2.100 J/kg°C</td></tr>
                        <tr><td>Kalor jenis air</td><td>4.200 J/kg°C</td></tr>
                        <tr><td>Kalor lebur es</td><td>336.000 J/kg</td></tr>
                    </tbody>
                </table>
            </div>

            <div class="m2-question-box">
                <h3>Pertanyaan pemantik</h3>
                <p>
                    Bagaimana kalor jenis memengaruhi kenaikan suhu suatu
                    zat, dan bagaimana Asas Black dapat digunakan untuk
                    menentukan kondisi akhir campuran es dan air?
                </p>
            </div>
        </section>

        <!-- TAHAP 2 -->
<section class="m2-section m2-pbl-section" id="m2-stage2">
    <div class="m2-section-heading">
        <span class="m2-number">03</span>
        <div>
            <span class="m2-stage-label">TAHAP 2 · PBL</span>
            <h2>Mengorganisasikan Peserta Didik untuk Belajar</h2>
            <p>Rumuskan masalah dan tuliskan dugaan sementara berdasarkan kasus yang telah diamati.</p>
        </div>
    </div>

    <div class="m2-instruction-card">
        <h3>Petunjuk kegiatan kelompok</h3>
        <ol>
            <li>Bentuk kelompok sesuai arahan guru.</li>
            <li>Buka E-LKPD 2 yang telah disediakan.</li>
            <li>Diskusikan kasus kalor jenis dan pencampuran es dengan air.</li>
            <li>Tentukan pembagian tugas selama penyelidikan.</li>
            <li>Tuliskan rumusan masalah dan dugaan sementara kelompok.</li>
        </ol>
    </div>

    <div class="m2-hypothesis-grid">
        <article class="m2-hypothesis-card">
            <span>RUMUSAN MASALAH 1</span>
            <h3>Kalor jenis dan perubahan suhu</h3>
            <p>
                Bagaimana pengaruh kalor jenis terhadap perubahan suhu
                zat ketika menerima kalor dengan massa dan jumlah kalor
                yang sama?
            </p>
        </article>

        <article class="m2-hypothesis-card">
            <span>RUMUSAN MASALAH 2</span>
            <h3>Pencampuran es dan air</h3>
            <p>
                Apakah kalor yang dilepaskan air hangat cukup untuk
                menaikkan suhu dan meleburkan seluruh es?
            </p>
        </article>
    </div>

    <!-- FORMULIR HIPOTESIS -->
    <div class="m2-hypothesis-form">
        <div class="m2-hypothesis-form-heading">
            <span>💡</span>
            <div>
                <span class="m2-small-label">RUMUSAN MASALAH DAN HIPOTESIS KELOMPOK</span>
                <h3>Bagaimana dugaan sementara kelompokmu?</h3>
                <p>
                    Diskusikan bersama anggota kelompok sebelum melakukan
                    penyelidikan. Hipotesis akan diuji melalui simulasi
                    pada tahap berikutnya.
                </p>
            </div>
        </div>

        <div class="m2-hypothesis-field">
            <label for="m2-problem-formulation">
                A. Rumusan masalah kelompok
            </label>
            <textarea
                id="m2-problem-formulation"
                rows="3"
                placeholder="Tuliskan pertanyaan utama yang ingin diselidiki kelompok..."
            ></textarea>
        </div>

        <div class="m2-hypothesis-field">
            <label for="m2-hypothesis-specific">
                B. Dugaan sementara kasus kalor jenis
            </label>
            <textarea
                id="m2-hypothesis-specific"
                rows="3"
                placeholder="Menurut kelompok kami, semakin besar kalor jenis suatu zat, maka..."
            ></textarea>
        </div>

        <div class="m2-hypothesis-field">
            <label for="m2-hypothesis-ice">
                C. Dugaan sementara kasus pencampuran es dan air
            </label>
            <textarea
                id="m2-hypothesis-ice"
                rows="3"
                placeholder="Menurut kelompok kami, ketika es bersuhu -10°C dicampurkan dengan air 50°C, maka..."
            ></textarea>
        </div>

        <div class="m2-hypothesis-note">
            <strong>Catatan penyelidikan</strong>
            <p>
                Dugaan sementara tidak harus langsung benar. Kalian akan
                membuktikan hipotesis melalui simulasi, pengamatan, dan
                perhitungan fisika pada tahap penyelidikan.
            </p>
        </div>
    </div>
</section>
        <!-- TAHAP 3 -->
        <section class="m2-section m2-pbl-section" id="m2-stage3">
            <div class="m2-section-heading">
                <span class="m2-number">04</span>
                <div>
                    <span class="m2-stage-label">TAHAP 3 · PBL</span>
                    <h2>Membimbing Penyelidikan Individual maupun Kelompok</h2>
                    <p>Pelajari konsep dan lakukan penyelidikan melalui simulasi.</p>
                </div>
            </div>

            <!-- MATERI KALOR -->
            <article class="m2-material-card">
                <span class="m2-small-label">MATERI 1</span>
                <h3>Kalor dan Kalor Jenis</h3>
                <p>
                    Kalor merupakan energi yang berpindah dari benda
                    bersuhu lebih tinggi ke benda bersuhu lebih rendah
                    akibat perbedaan suhu.
                </p>

                <div class="m2-formula">
                    Q = m × c × ΔT
                </div>

                <div class="m2-variable-grid">
                    <div><strong>Q</strong><span>Kalor (J)</span></div>
                    <div><strong>m</strong><span>Massa (kg)</span></div>
                    <div><strong>c</strong><span>Kalor jenis (J/kg°C)</span></div>
                    <div><strong>ΔT</strong><span>Perubahan suhu (°C)</span></div>
                </div>

                <div class="m2-example">
                    <strong>Contoh:</strong>
                    <p>
                        Air bermassa 0,5 kg dipanaskan dari 25°C menjadi
                        35°C. Jika kalor jenis air 4.200 J/kg°C, kalor
                        yang dibutuhkan adalah:
                    </p>
                    <p>Q = 0,5 × 4.200 × 10 = 21.000 J</p>
                </div>
            </article>

            <!-- SIMULASI KALOR JENIS -->
            <article class="m2-simulation-card" id="m2-specific-heat">
                <div class="m2-simulation-heading">
                    <span>SIMULASI 1</span>
                    <h3>Eksperimen Kalor Jenis</h3>
                    <p>
                        Ubah massa, kalor jenis, dan kalor yang diberikan.
                        Amati perubahan suhu yang terjadi.
                    </p>
                </div>

                <div class="m2-control-grid">
                    <label>
                        Massa zat (kg)
                        <input type="number" id="m2-mass" value="1" min="0.1" max="10" step="0.1">
                    </label>

                    <label>
                        Kalor jenis (J/kg°C)
                        <input type="number" id="m2-specific" value="4200" min="100" max="10000" step="100">
                    </label>

                    <label>
                        Kalor diberikan (J)
                        <input type="number" id="m2-heat" value="42000" min="100" max="1000000" step="1000">
                    </label>

                    <label>
                        Suhu awal (°C)
                        <input type="number" id="m2-start-temp" value="25" min="-100" max="500">
                    </label>
                </div>

                <button class="m2-primary-button" id="m2-calculate-heat">
                    Hitung Perubahan Suhu
                </button>

                <div class="m2-result-panel" id="m2-heat-result" aria-live="polite">
                    <p>Masukkan data, lalu tekan tombol hitung.</p>
                </div>

                <div class="m2-observation">
                    <strong>Amati:</strong>
                    <p>
                        Apa yang terjadi pada kenaikan suhu jika kalor
                        jenis zat diperbesar sementara massa dan kalor
                        yang diberikan tetap?
                    </p>
                </div>
            </article>

            <!-- MATERI KALOR LATEN -->
            <article class="m2-material-card">
                <span class="m2-small-label">MATERI 2</span>
                <h3>Kalor Laten dan Perubahan Wujud</h3>
                <p>
                    Ketika zat mengalami perubahan wujud, kalor yang
                    diterima digunakan untuk mengubah wujud zat.
                    Selama proses perubahan wujud berlangsung,
                    suhu zat tetap.
                </p>

                <div class="m2-formula">
                    Q = m × L
                </div>

                <div class="m2-variable-grid">
                    <div><strong>Q</strong><span>Kalor (J)</span></div>
                    <div><strong>m</strong><span>Massa (kg)</span></div>
                    <div><strong>L</strong><span>Kalor laten (J/kg)</span></div>
                </div>

                <h4>Perubahan wujud air</h4>
                <div class="m2-phase-flow">
                    <div>🧊<strong>Es</strong><span>Padat</span></div>
                    <span>→</span>
                    <div>💧<strong>Air</strong><span>Cair</span></div>
                    <span>→</span>
                    <div>☁️<strong>Uap</strong><span>Gas</span></div>
                </div>
            </article>

            <!-- SIMULASI GRAFIK PEMANASAN -->
            <article class="m2-simulation-card">
                <div class="m2-simulation-heading">
                    <span>SIMULASI 2A</span>
                    <h3>Grafik Pemanasan Es hingga Uap</h3>
                    <p>
                        Amati perubahan suhu ketika es menerima kalor
                        secara bertahap.
                    </p>
                </div>

                <div class="m2-heating-curve">
                    <svg viewBox="0 0 600 300" role="img" aria-label="Grafik perubahan suhu terhadap kalor">
                        <line x1="65" y1="20" x2="65" y2="250" stroke="currentColor" stroke-width="2"/>
                        <line x1="65" y1="250" x2="565" y2="250" stroke="currentColor" stroke-width="2"/>

                        <text x="12" y="25" font-size="12" fill="currentColor">T (°C)</text>
                        <text x="510" y="280" font-size="12" fill="currentColor">Kalor</text>

                        <line x1="65" y1="190" x2="565" y2="190" stroke="#94a3b8" stroke-dasharray="5 5"/>
                        <line x1="65" y1="100" x2="565" y2="100" stroke="#94a3b8" stroke-dasharray="5 5"/>

                        <text x="35" y="194" font-size="12" fill="currentColor">0</text>
                        <text x="25" y="104" font-size="12" fill="currentColor">100</text>

                        <polyline
                            points="65,235 145,190 260,190 340,100 450,100 530,30"
                            fill="none"
                            stroke="#16a085"
                            stroke-width="4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                        />

                        <text x="100" y="220" font-size="12" fill="currentColor">Es</text>
                        <text x="180" y="178" font-size="12" fill="currentColor">Melebur</text>
                        <text x="285" y="130" font-size="12" fill="currentColor">Air</text>
                        <text x="370" y="88" font-size="12" fill="currentColor">Menguap</text>
                        <text x="495" y="25" font-size="12" fill="currentColor">Uap</text>
                    </svg>
                </div>

                <div class="m2-observation">
                    <strong>Analisis grafik:</strong>
                    <p>
                        Pada bagian grafik yang mendatar, kalor digunakan
                        untuk perubahan wujud sehingga suhu tetap.
                    </p>
                </div>
            </article>

            <!-- GRAFIK Q-M -->
            <article class="m2-simulation-card">
                <div class="m2-simulation-heading">
                    <span>SIMULASI 2B</span>
                    <h3>Analisis Grafik Kalor Lebur (Q–m)</h3>
                    <p>
                        Bandingkan hubungan kalor dengan massa pada
                        lima zat yang sedang melebur.
                    </p>
                </div>

                <div class="m2-graph-controls">
                    <label for="m2-substance">Pilih zat untuk diamati</label>
                    <select id="m2-substance">
                        <option value="A">Zat A</option>
                        <option value="B">Zat B</option>
                        <option value="C">Zat C</option>
                        <option value="D">Zat D</option>
                        <option value="E">Zat E</option>
                    </select>
                </div>

                <div class="m2-graph-result">
                    <div class="m2-graph-visual">
                        <svg viewBox="0 0 520 300" role="img" aria-label="Grafik kalor terhadap massa">
                            <line x1="55" y1="20" x2="55" y2="250" stroke="currentColor" stroke-width="2"/>
                            <line x1="55" y1="250" x2="480" y2="250" stroke="currentColor" stroke-width="2"/>

                            <text x="15" y="25" fill="currentColor" font-size="13">Q</text>
                            <text x="460" y="278" fill="currentColor" font-size="13">m</text>

                            <line x1="55" y1="190" x2="480" y2="190" stroke="#94a3b8" stroke-dasharray="4 5"/>
                            <line x1="55" y1="130" x2="480" y2="130" stroke="#94a3b8" stroke-dasharray="4 5"/>
                            <line x1="55" y1="70" x2="480" y2="70" stroke="#94a3b8" stroke-dasharray="4 5"/>

                            <polyline id="m2-graph-line"
                                points="55,250 430,40"
                                fill="none"
                                stroke="#16a085"
                                stroke-width="4"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>

                    <div class="m2-graph-info" id="m2-graph-info">
                        <strong>Zat A</strong>
                        <span>Kalor lebur: 100.000 J/kg</span>
                    </div>
                </div>

                <div class="m2-observation">
                    <strong>Petunjuk analisis:</strong>
                    <p>
                        Pada grafik Q–m, kemiringan atau gradien garis
                        menunjukkan besar kalor lebur zat (L).
                    </p>
                    <p>
                        Semakin besar gradien, semakin besar kalor
                        yang dibutuhkan untuk meleburkan setiap
                        satuan massa zat.
                    </p>
                </div>
            </article>

            <!-- MATERI ASAS BLACK -->
            <article class="m2-material-card">
                <span class="m2-small-label">MATERI 3</span>
                <h3>Asas Black</h3>
                <p>
                    Ketika dua zat dengan suhu berbeda dicampurkan,
                    kalor berpindah dari zat bersuhu tinggi menuju
                    zat bersuhu rendah hingga mencapai kesetimbangan
                    termal.
                </p>

                <div class="m2-formula">
                    Q lepas = Q terima
                </div>

                <p>
                    Pada pencampuran dua zat cair tanpa perubahan wujud,
                    persamaan yang digunakan adalah:
                </p>

                <div class="m2-formula">
                    m₁c₁(T₁ − Tₐ) = m₂c₂(Tₐ − T₂)
                </div>

                <p>
                    Untuk kasus es dan air, perhitungan dilakukan
                    bertahap: menaikkan suhu es hingga 0°C,
                    meleburkan es, lalu menghitung suhu akhir
                    jika masih terdapat kalor tersisa.
                </p>
            </article>

           <!-- SIMULASI KALORIMETER VIRTUAL -->
<article class="m2-simulation-card" id="m2-calorimeter">
    <div class="m2-simulation-heading">
        <span>SIMULASI 3 · EKSPLORASI KALORIMETER VIRTUAL</span>
        <h3>Eksplorasi Pencampuran Es dan Air</h3>
        <p>
            Atur kondisi awal es dan air, jalankan simulasi, kemudian
            amati perpindahan kalor dan hasil perhitungan untuk
            membuktikan kondisi akhir campuran.
        </p>
    </div>

    <!-- VISUAL KALORIMETER -->
    <div class="m2-virtual-lab">
        <div class="m2-virtual-lab-top">
            <span>LABORATORIUM VIRTUAL</span>
            <span id="m2-simulation-status">MENUNGGU SIMULASI</span>
        </div>

        <div class="m2-calorimeter-visual" id="m2-calorimeter-visual">
            <div class="m2-ice-cube" id="m2-visual-ice">🧊</div>

            <div class="m2-water-cup">
                <div class="m2-cup-liquid" id="m2-visual-water"></div>
            </div>

            <div class="m2-calorimeter-caption" id="m2-visual-caption">
                Es −10°C + Air 50°C
            </div>
        </div>

        <div class="m2-thermal-indicators">
            <div>
                <span>Suhu awal es</span>
                <strong id="m2-display-ice-temp">−10°C</strong>
            </div>
            <div>
                <span>Suhu awal air</span>
                <strong id="m2-display-water-temp">50°C</strong>
            </div>
            <div>
                <span>Kondisi campuran</span>
                <strong id="m2-display-condition">Belum diuji</strong>
            </div>
        </div>
    </div>

    <!-- PENGATURAN VARIABEL -->
    <div class="m2-experiment-settings">
        <h4>Pengaturan variabel percobaan</h4>
        <p>
            Gunakan nilai awal yang sama dengan kasus pada E-LKPD 2.
            Kalian juga dapat mengubah data untuk mengamati pengaruhnya.
        </p>

        <div class="m2-control-grid">
            <label>
                Massa es (gram)
                <input type="number" id="m2-ice-mass"
                    value="100" min="1" max="1000" step="1">
            </label>

            <label>
                Suhu awal es (°C)
                <input type="number" id="m2-ice-temp"
                    value="-10" min="-100" max="0" step="1">
            </label>

            <label>
                Massa air hangat (gram)
                <input type="number" id="m2-water-mass"
                    value="190.48" min="1" max="1000" step="0.01">
            </label>

            <label>
                Suhu awal air (°C)
                <input type="number" id="m2-water-temp"
                    value="50" min="0" max="100" step="1">
            </label>
        </div>

        <div class="m2-constant-info">
            <span>c es = 2.100 J/kg°C</span>
            <span>c air = 4.200 J/kg°C</span>
            <span>L es = 336.000 J/kg</span>
        </div>

        <button class="m2-primary-button" id="m2-run-calorimeter">
            Jalankan Eksplorasi Kalorimeter
        </button>

        <button class="m2-secondary-button" id="m2-reset-calorimeter" type="button">
            Reset Data Awal
        </button>
    </div>

    <!-- PROSES PERPINDAHAN KALOR -->
    <div class="m2-transfer-panel">
        <h4>Proses perpindahan kalor</h4>
        <div class="m2-transfer-flow">
            <div class="m2-transfer-item">
                <span>♨️</span>
                <strong>Air hangat</strong>
                <small>Melepaskan kalor</small>
            </div>
            <div class="m2-transfer-arrow">→</div>
            <div class="m2-transfer-item">
                <span>🧊</span>
                <strong>Es</strong>
                <small>Menerima kalor</small>
            </div>
        </div>
        <p>
            Kalor berpindah dari air bersuhu lebih tinggi menuju es
            bersuhu lebih rendah. Energi yang dilepas air digunakan
            untuk menaikkan suhu es dan meleburkannya.
        </p>
    </div>

    <!-- HASIL PERHITUNGAN -->
    <div id="m2-calorimeter-result"
         class="m2-calculation-result"
         aria-live="polite">
        <h4>Hasil penyelidikan</h4>
        <p>
            Atur variabel, kemudian tekan tombol
            <strong>Jalankan Eksplorasi Kalorimeter</strong>
            untuk menampilkan hasil perhitungan.
        </p>
    </div>

    <!-- TABEL PANDUAN E-LKPD -->
    <div class="m2-lkpd-table-guide">
        <h4>Hasil perhitungan untuk dicatat pada E-LKPD 2</h4>
        <p>
            Salin hasil perhitungan simulasi ke tabel E-LKPD yang telah
            disediakan. Website ini berfungsi sebagai media eksplorasi,
            bukan pengganti lembar kerja siswa.
        </p>

        <div class="m2-table-scroll">
            <table>
                <thead>
                    <tr>
                        <th>Tahapan perhitungan</th>
                        <th>Rumus fisika</th>
                        <th>Hasil</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Kalor dilepas air hangat</td>
                        <td>Q lepas = m air × c air × ΔT</td>
                        <td id="m2-lkpd-q-release">—</td>
                    </tr>
                    <tr>
                        <td>Kalor diserap es untuk naik suhu</td>
                        <td>Q₁ = m es × c es × ΔT</td>
                        <td id="m2-lkpd-q-warm">—</td>
                    </tr>
                    <tr>
                        <td>Sisa kalor untuk meleburkan es</td>
                        <td>Q sisa = Q lepas − Q₁</td>
                        <td id="m2-lkpd-q-remaining">—</td>
                    </tr>
                    <tr>
                        <td>Massa es yang mampu dileburkan</td>
                        <td>m lebur = Q sisa / L es</td>
                        <td id="m2-lkpd-melt-capacity">—</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>

    <div class="m2-observation">
        <strong>Pertanyaan analisis</strong>
        <p>
            1. Apakah kalor yang dilepaskan air hangat cukup untuk
            menaikkan suhu dan meleburkan seluruh es?
        </p>
        <p>
            2. Bagaimana kondisi akhir campuran berdasarkan hasil
            perhitungan simulasi?
        </p>
        <p>
            3. Apa yang terjadi jika massa es atau suhu awal air
            diubah?
        </p>
    </div>
</article>
            <!-- PANDUAN LKPD -->
            <div class="m2-lkpd-guide">
                <div class="m2-lkpd-icon">📘</div>
                <div>
                    <h3>Panduan pengisian E-LKPD 2</h3>
                    <p>
                        Gunakan hasil simulasi untuk mengisi tabel
                        perhitungan kalor yang dilepas air hangat,
                        kalor yang diserap es, sisa kalor, dan massa
                        es yang dapat dileburkan pada E-LKPD 2.
                    </p>
                    <p>
                        Amati juga grafik Q–m dari lima zat dan
                        jawablah pertanyaan analisis pada lembar kerja.
                    </p>
                </div>
            </div>
        </section>

        <!-- TAHAP 4 -->
        <section class="m2-section m2-pbl-section" id="m2-stage4">
            <div class="m2-section-heading">
                <span class="m2-number">05</span>
                <div>
                    <span class="m2-stage-label">TAHAP 4 · PBL</span>
                    <h2>Mengembangkan dan Menyajikan Hasil Karya</h2>
                    <p>Sampaikan hasil penyelidikan kelompok.</p>
                </div>
            </div>

            <div class="m2-presentation-card">
                <h3>Persiapan presentasi kelompok</h3>
                <ul>
                    <li>Jelaskan hubungan kalor jenis dengan kenaikan suhu.</li>
                    <li>Tunjukkan hasil analisis grafik Q–m.</li>
                    <li>Jelaskan perhitungan kalor pada kasus es dan air.</li>
                    <li>Sampaikan apakah es mencair seluruhnya atau tersisa.</li>
                    <li>Berikan alasan berdasarkan hasil perhitungan.</li>
                </ul>
                <div class="m2-presentation-note">
                    Catat hasil akhir dan kesimpulan pada lembar E-LKPD 2.
                </div>
            </div>
        </section>

        <!-- TAHAP 5 -->
        <section class="m2-section m2-pbl-section" id="m2-stage5">
            <div class="m2-section-heading">
                <span class="m2-number">06</span>
                <div>
                    <span class="m2-stage-label">TAHAP 5 · PBL</span>
                    <h2>Menganalisis dan Mengevaluasi Proses Pemecahan Masalah</h2>
                    <p>Uji pemahaman melalui kuis interaktif.</p>
                </div>
            </div>

            <div class="m2-quiz-card">
                <div class="m2-quiz-header">
                    <div>
                        <span class="m2-small-label">EVALUASI PEMBELAJARAN</span>
                        <h3>Kuis Interaktif 2</h3>
                        <p>Jawablah seluruh pertanyaan berikut.</p>
                    </div>
                    <div class="m2-quiz-count" id="m2-quiz-count">0/10</div>
                </div>

                <div class="m2-quiz-progress">
                    <div id="m2-quiz-progress-bar"></div>
                </div>

                <div id="m2-questions"></div>

                <button class="m2-primary-button" id="m2-submit-quiz">
                    Periksa Jawaban
                </button>

                <div id="m2-quiz-result" class="m2-quiz-result" aria-live="polite"></div>
            </div>
        </section>

        <!-- PENUTUP -->
        <section class="m2-closing-card">
            <span>🎯</span>
            <h2>Hebat! Penyelidikan Pertemuan 2 Selesai</h2>
            <p>
                Kamu telah mempelajari kalor jenis, kalor laten,
                perubahan wujud, dan Asas Black.
                Siapkan diri untuk mempelajari perpindahan kalor
                pada pertemuan berikutnya.
            </p>
        </section>

    </div>
    `;
};


/* =========================================================
   INTERAKSI DAN SIMULASI PERTEMUAN 2
========================================================= */

window.initMeeting2Page = function () {

    const $ = (id) => document.getElementById(id);

    /* SIMULASI 1: KALOR JENIS */

    const heatButton = $("m2-calculate-heat");

    if (heatButton) {
        heatButton.addEventListener("click", () => {
            const mass = Number($("m2-mass").value);
            const specific = Number($("m2-specific").value);
            const heat = Number($("m2-heat").value);
            const initialTemp = Number($("m2-start-temp").value);
            const result = $("m2-heat-result");

            if (
                !Number.isFinite(mass) ||
                !Number.isFinite(specific) ||
                !Number.isFinite(heat) ||
                !Number.isFinite(initialTemp) ||
                mass <= 0 || specific <= 0 || heat < 0
            ) {
                result.innerHTML = "<p>Periksa kembali data yang dimasukkan.</p>";
                return;
            }

            const deltaT = heat / (mass * specific);
            const finalTemp = initialTemp + deltaT;

            result.innerHTML = `
                <h4>Hasil Perhitungan</h4>
                <div class="m2-result-number">
                    ${deltaT.toFixed(2)} °C
                </div>
                <p>Perubahan suhu (ΔT)</p>
                <div class="m2-result-detail">
                    <span>Suhu awal</span>
                    <strong>${initialTemp.toFixed(2)} °C</strong>
                </div>
                <div class="m2-result-detail">
                    <span>Suhu akhir</span>
                    <strong>${finalTemp.toFixed(2)} °C</strong>
                </div>
                <div class="m2-result-detail">
                    <span>Kalor diberikan</span>
                    <strong>${heat.toLocaleString("id-ID")} J</strong>
                </div>
                <p class="m2-result-explanation">
                    Semakin besar kalor jenis zat, semakin kecil
                    perubahan suhu jika massa dan kalor yang diberikan
                    tetap.
                </p>
            `;
        });
    }


    /* SIMULASI 2B: GRAFIK Q-M */

    const substances = {
        A: { latent: 100000 },
        B: { latent: 200000 },
        C: { latent: 150000 },
        D: { latent: 300000 },
        E: { latent: 250000 }
    };

    const substanceSelect = $("m2-substance");

    function updateM2Graph() {
        if (!substanceSelect) return;

        const selected = substanceSelect.value;
        const latent = substances[selected].latent;

        const maxLatent = 300000;
        const endY = 250 - (latent / maxLatent) * 210;

        const line = $("m2-graph-line");
        const info = $("m2-graph-info");

        line.setAttribute(
            "points",
            `55,250 430,${endY}`
        );

        info.innerHTML = `
            <strong>Zat ${selected}</strong>
            <span>Kalor lebur: ${latent.toLocaleString("id-ID")} J/kg</span>
            <span>Gradien grafik: ${latent.toLocaleString("id-ID")}</span>
        `;
    }

    if (substanceSelect) {
        substanceSelect.addEventListener("change", updateM2Graph);
        updateM2Graph();
    }

/* =========================================================
   SIMULASI 3: EKSPLORASI KALORIMETER VIRTUAL
========================================================= */

const calorimeterButton = $("m2-run-calorimeter");
const resetCalorimeterButton = $("m2-reset-calorimeter");

function formatJoule(value) {
    return value.toLocaleString("id-ID", {
        maximumFractionDigits: 2
    }) + " J";
}

function formatGram(value) {
    return value.toLocaleString("id-ID", {
        maximumFractionDigits: 2
    }) + " gram";
}

function runCalorimeterSimulation() {

    const iceMassGram = Number($("m2-ice-mass").value);
    const iceTemp = Number($("m2-ice-temp").value);
    const waterMassGram = Number($("m2-water-mass").value);
    const waterTemp = Number($("m2-water-temp").value);

    const result = $("m2-calorimeter-result");

    const cIce = 2100;
    const cWater = 4200;
    const latentHeat = 336000;

    // Validasi input
    if (
        !Number.isFinite(iceMassGram) ||
        !Number.isFinite(iceTemp) ||
        !Number.isFinite(waterMassGram) ||
        !Number.isFinite(waterTemp) ||
        iceMassGram <= 0 ||
        waterMassGram <= 0 ||
        iceTemp > 0 ||
        waterTemp < 0 ||
        waterTemp > 100
    ) {
        result.innerHTML = `
            <h4>Data belum valid</h4>
            <p>
                Pastikan massa es dan air lebih dari nol,
                suhu es tidak lebih dari 0°C, dan suhu air
                berada antara 0°C sampai 100°C.
            </p>
        `;
        return;
    }

    // Konversi gram ke kilogram
    const mIce = iceMassGram / 1000;
    const mWater = waterMassGram / 1000;

    // Tahap 1: kalor dilepas air hangat sampai 0°C
    const qReleased = mWater * cWater * waterTemp;

    // Tahap 2: kalor untuk menaikkan suhu es sampai 0°C
    const qIceWarm = mIce * cIce * Math.abs(iceTemp);

    // Tahap 3: sisa kalor setelah es mencapai 0°C
    const qRemaining = qReleased - qIceWarm;

    let meltCapacity = 0;
    let actualMelted = 0;
    let remainingIce = 0;
    let finalTemp = 0;
    let finalCondition = "";
    let qUsedForMelting = 0;
    let surplusHeat = 0;

    if (qRemaining <= 0) {

        // Kalor belum cukup untuk menaikkan seluruh es sampai 0°C.
        // Model ini mengasumsikan belum terjadi peleburan.
        finalTemp =
            (qReleased + mIce * cIce * iceTemp) /
            (mIce * cIce + mWater * cWater);

        finalCondition = "Es belum seluruhnya mencapai 0°C dan belum melebur.";
        remainingIce = mIce;

    } else {

        // Tahap 4: kapasitas massa es yang dapat dileburkan
        meltCapacity = qRemaining / latentHeat;

        if (meltCapacity < mIce) {

            actualMelted = meltCapacity;
            remainingIce = mIce - actualMelted;
            qUsedForMelting = qRemaining;

            finalTemp = 0;
            finalCondition = "Sebagian es melebur dan sebagian es masih tersisa.";

        } else {

            // Seluruh es dapat melebur
            actualMelted = mIce;
            remainingIce = 0;

            qUsedForMelting = mIce * latentHeat;
            surplusHeat = qRemaining - qUsedForMelting;

            // Kalor sisa menaikkan suhu seluruh air hasil campuran
            finalTemp =
                surplusHeat /
                ((mWater + mIce) * cWater);

            finalCondition = "Seluruh es melebur. Kalor yang tersisa menaikkan suhu air campuran.";
        }
    }

    // Tampilkan data pengamatan
    $("m2-display-ice-temp").textContent =
        iceTemp.toLocaleString("id-ID") + "°C";

    $("m2-display-water-temp").textContent =
        waterTemp.toLocaleString("id-ID") + "°C";

    $("m2-display-condition").textContent =
        remainingIce > 0 ? "Es tersisa" : "Es melebur";

    $("m2-simulation-status").textContent = "SIMULASI SELESAI";

    $("m2-visual-caption").textContent =
        remainingIce > 0
            ? "Campuran masih mengandung es"
            : "Seluruh es telah melebur";

    // Atur visual berdasarkan hasil
    $("m2-visual-ice").style.opacity =
        remainingIce > 0 ? "1" : "0.15";

    $("m2-visual-water").style.height =
        remainingIce > 0 ? "65%" : "85%";

    // Hasil tabel sesuai E-LKPD
    $("m2-lkpd-q-release").textContent =
        formatJoule(qReleased);

    $("m2-lkpd-q-warm").textContent =
        formatJoule(qIceWarm);

    $("m2-lkpd-q-remaining").textContent =
        formatJoule(qRemaining);

    $("m2-lkpd-melt-capacity").textContent =
        formatGram(meltCapacity * 1000);

    // Ringkasan hasil perhitungan
    result.innerHTML = `
        <h4>Hasil penyelidikan kalorimeter</h4>

        <div class="m2-calculation-step">
            <span>1. Kalor yang dilepas air hangat</span>
            <strong>${formatJoule(qReleased)}</strong>
            <small>
                Q lepas = m air × c air × (T air − 0°C)
            </small>
        </div>

        <div class="m2-calculation-step">
            <span>2. Kalor yang diserap es untuk naik suhu</span>
            <strong>${formatJoule(qIceWarm)}</strong>
            <small>
                Q₁ = m es × c es × (0°C − T es)
            </small>
        </div>

        <div class="m2-calculation-step">
            <span>3. Sisa kalor untuk meleburkan es</span>
            <strong>${formatJoule(qRemaining)}</strong>
            <small>
                Q sisa = Q lepas − Q₁
            </small>
        </div>

        <div class="m2-calculation-step">
            <span>4. Massa es yang mampu dileburkan</span>
            <strong>${formatGram(meltCapacity * 1000)}</strong>
            <small>
                m lebur = Q sisa / L es
            </small>
        </div>

        <div class="m2-calculation-step">
            <span>Massa es awal</span>
            <strong>${formatGram(iceMassGram)}</strong>
        </div>

        <div class="m2-calculation-step">
            <span>Massa es yang benar-benar melebur</span>
            <strong>${formatGram(actualMelted * 1000)}</strong>
        </div>

        <div class="m2-calculation-step">
            <span>Massa es yang tersisa</span>
            <strong>${formatGram(remainingIce * 1000)}</strong>
        </div>

        <div class="m2-final-state">
            <span>KESIMPULAN SIMULASI</span>
            <h3>${finalCondition}</h3>
            <p>
                Suhu akhir campuran dalam model kesetimbangan:
            </p>
            <strong>${finalTemp.toFixed(2)} °C</strong>
            ${
                surplusHeat > 0
                    ? `<p>Kalor berlebih setelah seluruh es melebur: ${formatJoule(surplusHeat)}</p>`
                    : ""
            }
        </div>

        <div class="m2-observation">
            <strong>Interpretasi hasil</strong>
            <p>
                Kapasitas peleburan menunjukkan massa es maksimum
                yang dapat dileburkan oleh sisa kalor. Massa es yang
                benar-benar melebur tidak dapat melebihi massa es awal.
            </p>
        </div>
    `;
}

if (calorimeterButton) {
    calorimeterButton.addEventListener(
        "click",
        runCalorimeterSimulation
    );
}

if (resetCalorimeterButton) {
    resetCalorimeterButton.addEventListener("click", () => {

        $("m2-ice-mass").value = 100;
        $("m2-ice-temp").value = -10;
        $("m2-water-mass").value = 190.48;
        $("m2-water-temp").value = 50;

        $("m2-calorimeter-result").innerHTML = `
            <h4>Hasil penyelidikan</h4>
            <p>
                Data telah dikembalikan ke kondisi awal E-LKPD 2.
                Tekan tombol jalankan simulasi untuk memulai kembali.
            </p>
        `;

        $("m2-lkpd-q-release").textContent = "—";
        $("m2-lkpd-q-warm").textContent = "—";
        $("m2-lkpd-q-remaining").textContent = "—";
        $("m2-lkpd-melt-capacity").textContent = "—";

        $("m2-display-ice-temp").textContent = "−10°C";
        $("m2-display-water-temp").textContent = "50°C";
        $("m2-display-condition").textContent = "Belum diuji";
        $("m2-simulation-status").textContent = "MENUNGGU SIMULASI";
        $("m2-visual-caption").textContent = "Es −10°C + Air 50°C";

        $("m2-visual-ice").style.opacity = "1";
        $("m2-visual-water").style.height = "65%";
    });
}


    /* KUIS INTERAKTIF 2 */

    const questions = [
        {
            q: "Kalor merupakan energi yang berpindah karena adanya ....",
            options: [
                "Perbedaan massa",
                "Perbedaan suhu",
                "Perbedaan volume",
                "Perbedaan bentuk"
            ],
            answer: 1,
            explanation: "Kalor berpindah akibat adanya perbedaan suhu."
        },
        {
            q: "Persamaan yang digunakan untuk menghitung kalor saat suhu zat berubah adalah ....",
            options: [
                "Q = m × c × ΔT",
                "Q = m × L",
                "Q = m × v",
                "Q = F × s"
            ],
            answer: 0,
            explanation: "Kalor sensibel dihitung menggunakan Q = m × c × ΔT."
        },
        {
            q: "Jika kalor yang diberikan dan massa zat tetap, zat dengan kalor jenis lebih besar akan mengalami ....",
            options: [
                "Kenaikan suhu lebih besar",
                "Kenaikan suhu lebih kecil",
                "Massa semakin besar",
                "Kalor jenis semakin kecil"
            ],
            answer: 1,
            explanation: "ΔT = Q/(m × c), sehingga semakin besar c, semakin kecil ΔT."
        },
        {
            q: "Ketika es melebur pada tekanan tetap, suhu es dan air yang terbentuk ....",
            options: [
                "Terus meningkat",
                "Terus menurun",
                "Tetap selama proses melebur",
                "Selalu menjadi 100°C"
            ],
            answer: 2,
            explanation: "Kalor digunakan untuk perubahan wujud, bukan menaikkan suhu."
        },
        {
            q: "Persamaan kalor laten adalah ....",
            options: [
                "Q = m × c × ΔT",
                "Q = m × L",
                "Q = F × a",
                "Q = P × t"
            ],
            answer: 1,
            explanation: "Kalor laten dihitung dengan Q = m × L."
        },
        {
            q: "Pada grafik hubungan Q terhadap m ketika zat melebur, gradien garis menyatakan ....",
            options: [
                "Kalor jenis",
                "Suhu zat",
                "Kalor lebur",
                "Massa jenis"
            ],
            answer: 2,
            explanation: "Dari Q = mL, gradien grafik Q terhadap m adalah L."
        },
        {
            q: "Bunyi Asas Black adalah ....",
            options: [
                "Kalor lepas sama dengan kalor terima",
                "Massa lepas sama dengan massa terima",
                "Suhu selalu bertambah",
                "Kalor selalu sama dengan suhu"
            ],
            answer: 0,
            explanation: "Dalam sistem terisolasi, kalor yang dilepas sama dengan kalor yang diterima."
        },
        {
            q: "Air hangat bersuhu tinggi dicampurkan dengan air dingin. Kalor berpindah dari ....",
            options: [
                "Air dingin ke air hangat",
                "Air hangat ke air dingin",
                "Benda bermassa kecil ke besar",
                "Benda bermassa besar ke kecil"
            ],
            answer: 1,
            explanation: "Kalor berpindah dari suhu tinggi menuju suhu rendah."
        },
        {
            q: "Kalor yang dibutuhkan untuk meleburkan 0,1 kg es dengan kalor lebur 336.000 J/kg adalah ....",
            options: [
                "3.360 J",
                "16.800 J",
                "33.600 J",
                "336.000 J"
            ],
            answer: 2,
            explanation: "Q = mL = 0,1 × 336.000 = 33.600 J."
        },
        {
            q: "Jika kalor yang tersedia lebih besar daripada kalor yang dibutuhkan untuk meleburkan seluruh es, maka ....",
            options: [
                "Seluruh es tetap membeku",
                "Sebagian es pasti tersisa",
                "Seluruh es melebur dan kalor sisanya menaikkan suhu campuran",
                "Suhu campuran selalu tetap 0°C"
            ],
            answer: 2,
            explanation: "Setelah seluruh es melebur, kalor yang tersisa dapat menaikkan suhu air hasil pencairan."
        }
    ];

    const questionContainer = $("m2-questions");
    const submitButton = $("m2-submit-quiz");

    if (questionContainer) {

        questionContainer.innerHTML = questions.map((q, i) => `
            <article class="m2-question-item">
                <h4>${i + 1}. ${q.q}</h4>

                <div class="m2-question-options">
                    ${q.options.map((option, j) => `
                        <label class="m2-option">
                            <input
                                type="radio"
                                name="m2-question-${i}"
                                value="${j}"
                            >
                            <span>${String.fromCharCode(65 + j)}. ${option}</span>
                        </label>
                    `).join("")}
                </div>

                <div
                    class="m2-question-explanation"
                    id="m2-explanation-${i}"
                ></div>
            </article>
        `).join("");
    }

    if (submitButton && questionContainer) {

        submitButton.addEventListener("click", () => {

            let score = 0;
            let answered = 0;

            questions.forEach((q, i) => {

                const selected = document.querySelector(
                    `input[name="m2-question-${i}"]:checked`
                );

                const explanation = $(`m2-explanation-${i}`);

                if (selected) {
                    answered++;

                    const correct =
                        Number(selected.value) === q.answer;

                    if (correct) score++;

                    explanation.innerHTML = `
                        <p class="${correct ? "correct" : "incorrect"}">
                            ${correct ? "✓ Jawaban benar" : "✗ Jawaban belum tepat"}
                        </p>
                        <p>${q.explanation}</p>
                    `;

                } else {
                    explanation.innerHTML = `
                        <p class="incorrect">Belum dijawab.</p>
                    `;
                }
            });

            const finalScore = Math.round(
                (score / questions.length) * 100
            );

            $("m2-quiz-result").innerHTML = `
                <h3>Hasil Kuis</h3>
                <div class="m2-result-number">${finalScore}</div>
                <p>Skor kamu</p>
                <p>Jawaban benar: ${score} dari ${questions.length} soal.</p>
                <p>Soal terjawab: ${answered} dari ${questions.length} soal.</p>
            `;

            $("m2-quiz-result").scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    }

    /* UPDATE PROGRES KUIS */

    if (questionContainer) {

        const updateProgress = () => {
            const answered = questions.filter((q, i) =>
                document.querySelector(
                    `input[name="m2-question-${i}"]:checked`
                )
            ).length;

            $("m2-quiz-count").textContent =
                `${answered}/${questions.length}`;

            $("m2-quiz-progress-bar").style.width =
                `${answered / questions.length * 100}%`;
        };

        questionContainer.addEventListener("change", updateProgress);
    }

};