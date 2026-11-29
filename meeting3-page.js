/* =========================================================
   PERTEMUAN 3
   PERPINDAHAN KALOR: KONDUKSI, KONVEKSI, RADIASI
   Problem Based Learning
========================================================= */

window.renderMeeting3Page = function () {
    return `
    <div class="meeting-page meeting3-page">

        <!-- HEADER -->
        <section class="meeting-hero m3-hero">
            <div class="meeting-hero-content">
                <span class="meeting-label">PERTEMUAN 03 · FISIKA KELAS XI</span>
                <h1>Perpindahan Kalor</h1>
                <p>
                    Selidiki bagaimana kalor berpindah melalui konduksi,
                    konveksi, dan radiasi dalam berbagai peristiwa sehari-hari.
                </p>
                <div class="meeting-meta">
                    <span>⏱ 2 × 45 Menit</span>
                    <span>🔬 Problem Based Learning</span>
                </div>
            </div>
        </section>

        <!-- TUJUAN -->
        <section class="m3-section">
            <div class="m3-section-heading">
                <span class="m3-number">01</span>
                <div>
                    <h2>Tujuan Pembelajaran</h2>
                    <p>Kompetensi yang akan dicapai</p>
                </div>
            </div>

            <div class="m3-objective-grid">
                <article class="m3-objective-card">
                    <span>01</span>
                    <h3>Konduksi</h3>
                    <p>
                        Memahami faktor yang memengaruhi laju perpindahan
                        kalor dan menghitung laju aliran kalor melalui bahan.
                    </p>
                </article>
                <article class="m3-objective-card">
                    <span>02</span>
                    <h3>Sambungan Logam</h3>
                    <p>
                        Menganalisis suhu titik sambungan dua, tiga,
                        hingga empat batang logam berbeda konduktivitas.
                    </p>
                </article>
                <article class="m3-objective-card">
                    <span>03</span>
                    <h3>Konveksi</h3>
                    <p>
                        Menganalisis arus konveksi pada zat cair berdasarkan
                        perbedaan suhu dan massa jenis.
                    </p>
                </article>
                <article class="m3-objective-card">
                    <span>04</span>
                    <h3>Isolator Termal</h3>
                    <p>
                        Mengevaluasi fungsi jaket dalam menghambat
                        kehilangan kalor tubuh ke lingkungan.
                    </p>
                </article>
            </div>
        </section>

        <!-- NAVIGASI PBL -->
        <nav class="m3-stage-nav">
            <a href="#m3-stage1">01. Orientasi</a>
            <a href="#m3-stage2">02. Organisasi</a>
            <a href="#m3-stage3">03. Penyelidikan</a>
            <a href="#m3-stage4">04. Hasil Karya</a>
            <a href="#m3-stage5">05. Evaluasi</a>
        </nav>

        <!-- TAHAP 1 -->
        <section class="m3-section m3-pbl-section" id="m3-stage1">
            <div class="m3-section-heading">
                <span class="m3-number">02</span>
                <div>
                    <span class="m3-stage-label">TAHAP 1 · PBL</span>
                    <h2>Orientasi Peserta Didik pada Masalah</h2>
                    <p>Amati permasalahan berikut sebelum melakukan penyelidikan.</p>
                </div>
            </div>

            <article class="m3-problem-card">
                <span class="m3-problem-icon">🧥</span>
                <div>
                    <span class="m3-small-label">KASUS 1 · ISOLATOR TERMAL</span>
                    <h3>Apakah jaket menghasilkan panas?</h3>
                    <p>
                        Pada malam hari dengan suhu lingkungan 20°C,
                        tubuh manusia bersuhu 37°C kehilangan kalor
                        sebesar 120 J/s. Setelah memakai jaket tebal,
                        laju kehilangan kalor berkurang menjadi 40 J/s.
                    </p>
                    <div class="m3-debate-grid">
                        <div class="m3-debate-card">
                            <strong>Lisa</strong>
                            <p>
                                Jaket menghangatkan tubuh karena
                                menghasilkan kalor sebesar 80 J/s.
                            </p>
                        </div>
                        <div class="m3-debate-card">
                            <strong>Ayu</strong>
                            <p>
                                Jaket tidak menghasilkan kalor,
                                tetapi menghambat perpindahan kalor
                                dari tubuh ke lingkungan.
                            </p>
                        </div>
                    </div>
                    <div class="m3-question">
                        <strong>Pertanyaan:</strong>
                        Pendapat siapa yang benar secara ilmiah?
                        Jelaskan berdasarkan konsep perpindahan kalor.
                    </div>
                </div>
            </article>

            <article class="m3-problem-card m3-metal-problem">
                <span class="m3-problem-icon">🌡️</span>
                <div>
                    <span class="m3-small-label">KASUS 2 · SAMBUNGAN BATANG LOGAM</span>
                    <h3>Bagaimana menentukan suhu titik sambungan logam?</h3>
                    <p>
                        Tiga batang logam berbeda jenis disambungkan
                        pada satu titik. Ujung bebas batang pertama
                        bersuhu 100°C, sedangkan dua ujung lainnya
                        bersuhu 0°C. Perbandingan konduktivitas termalnya
                        adalah k₁ = 2k₂ = 3k₃.
                    </p>
                    <div class="m3-metal-diagram">
                        <div class="m3-metal-branch hot">
                            <span>100°C</span>
                            <div></div>
                            <small>Batang 1</small>
                        </div>
                        <div class="m3-metal-junction">
                            <span>?</span>
                            <small>Titik sambungan</small>
                        </div>
                        <div class="m3-metal-branches-cold">
                            <div class="m3-metal-branch">
                                <div></div>
                                <span>0°C</span>
                                <small>Batang 2</small>
                            </div>
                            <div class="m3-metal-branch">
                                <div></div>
                                <span>0°C</span>
                                <small>Batang 3</small>
                            </div>
                        </div>
                    </div>
                    <div class="m3-question">
                        Berapakah suhu tepat pada titik sambungan
                        ketiga batang logam tersebut?
                    </div>
                </div>
            </article>

            <div class="m3-question m3-convection-problem">
                <strong>Kasus 3 · Arus konveksi air</strong>
                <p>
                    Ketika air dipanaskan dari bagian bawah gelas,
                    mengapa air panas bergerak naik sedangkan air
                    yang lebih dingin bergerak turun?
                </p>
            </div>
        </section>

        <!-- TAHAP 2 -->
        <section class="m3-section m3-pbl-section" id="m3-stage2">
            <div class="m3-section-heading">
                <span class="m3-number">03</span>
                <div>
                    <span class="m3-stage-label">TAHAP 2 · PBL</span>
                    <h2>Mengorganisasikan Peserta Didik untuk Belajar</h2>
                    <p>Rumuskan masalah dan dugaan sementara kelompok.</p>
                </div>
            </div>

            <div class="m3-instruction-card">
                <h3>Petunjuk kegiatan kelompok</h3>
                <ol>
                    <li>Bentuk kelompok sesuai arahan guru.</li>
                    <li>Baca ketiga kasus pada tahap orientasi.</li>
                    <li>Diskusikan masalah perpindahan kalor.</li>
                    <li>Tentukan pembagian tugas kelompok.</li>
                    <li>Tuliskan rumusan masalah dan hipotesis awal.</li>
                </ol>
            </div>

            <div class="m3-hypothesis-form">
                <span class="m3-small-label">RUMUSAN MASALAH DAN HIPOTESIS AWAL</span>
                <h3>Diskusikan dugaan sementara kelompokmu</h3>
                <p>
                    Isikan jawaban berdasarkan pengetahuan awal.
                    Hasilnya akan dibandingkan dengan data penyelidikan.
                </p>

                <label for="m3-problem-formulation">
                    A. Rumusan masalah kelompok
                </label>
                <textarea id="m3-problem-formulation" rows="3"
                    placeholder="Tuliskan rumusan masalah yang akan diselidiki..."></textarea>

                <label for="m3-hypothesis-conduction">
                    B. Dugaan sementara tentang konduksi
                </label>
                <textarea id="m3-hypothesis-conduction" rows="3"
                    placeholder="Menurut kelompok kami, laju perpindahan kalor konduksi dipengaruhi oleh..."></textarea>

                <label for="m3-hypothesis-convection">
                    C. Dugaan sementara tentang konveksi
                </label>
                <textarea id="m3-hypothesis-convection" rows="3"
                    placeholder="Menurut kelompok kami, air yang dipanaskan dari bawah akan..."></textarea>

                <label for="m3-hypothesis-jacket">
                    D. Dugaan sementara tentang fungsi jaket
                </label>
                <textarea id="m3-hypothesis-jacket" rows="3"
                    placeholder="Menurut kelompok kami, pendapat yang benar adalah... karena..."></textarea>
            </div>
        </section>

        <!-- TAHAP 3 -->
        <section class="m3-section m3-pbl-section" id="m3-stage3">
            <div class="m3-section-heading">
                <span class="m3-number">04</span>
                <div>
                    <span class="m3-stage-label">TAHAP 3 · PBL</span>
                    <h2>Membimbing Penyelidikan Individual maupun Kelompok</h2>
                    <p>Pelajari konsep, amati percobaan, dan gunakan simulasi.</p>
                </div>
            </div>

            <!-- MATERI KONDUKSI -->
            <article class="m3-material-card">
                <span class="m3-small-label">MATERI 1</span>
                <h3>Perpindahan Kalor secara Konduksi</h3>
                <p>
                    Konduksi adalah perpindahan kalor yang tidak disertai
                    perpindahan partikel zat secara keseluruhan. Pada logam,
                    energi juga dihantarkan oleh elektron bebas.
                </p>
                <div class="m3-formula">H = k × A × ΔT / Δx</div>
                <div class="m3-variable-grid">
                    <div><strong>H</strong><span>Laju kalor (W)</span></div>
                    <div><strong>k</strong><span>Konduktivitas (W/mK)</span></div>
                    <div><strong>A</strong><span>Luas penampang (m²)</span></div>
                    <div><strong>Δx</strong><span>Tebal bahan (m)</span></div>
                </div>
                <p>
                    Laju konduksi semakin besar jika konduktivitas termal,
                    luas penampang, atau perbedaan suhu semakin besar.
                    Laju konduksi semakin kecil jika ketebalan bahan semakin besar.
                </p>
            </article>

            <!-- SIMULASI LAJU KONDUKSI -->
            <article class="m3-simulation-card">
                <div class="m3-simulation-heading">
                    <span>SIMULASI 1</span>
                    <h3>Eksplorasi Laju Konduksi pada Kaca Jendela</h3>
                    <p>
                        Ubah karakteristik bahan dan suhu kedua sisi
                        untuk mengetahui laju kalor yang melewati kaca.
                    </p>
                </div>

                <div class="m3-control-grid">
                    <label>
                        Konduktivitas kaca, k (W/mK)
                        <input type="number" id="m3-glass-k" value="0.8" min="0.01" step="0.01">
                    </label>
                    <label>
                        Luas kaca, A (m²)
                        <input type="number" id="m3-glass-area" value="1.5" min="0.01" step="0.1">
                    </label>
                    <label>
                        Suhu sisi panas (°C)
                        <input type="number" id="m3-glass-hot" value="30" step="1">
                    </label>
                    <label>
                        Suhu sisi dingin (°C)
                        <input type="number" id="m3-glass-cold" value="20" step="1">
                    </label>
                    <label>
                        Ketebalan kaca (cm)
                        <input type="number" id="m3-glass-thickness" value="5" min="0.1" step="0.1">
                    </label>
                </div>

                <button class="m3-primary-button" id="m3-calculate-conduction">
                    Hitung Laju Konduksi
                </button>
                <div class="m3-result-panel" id="m3-conduction-result" aria-live="polite">
                    <p>Masukkan data, lalu hitung laju perpindahan kalor.</p>
                </div>
            </article>

            <!-- SIMULASI SAMBUNGAN LOGAM -->
            <article class="m3-simulation-card" id="m3-metal-simulation">
                <div class="m3-simulation-heading">
                    <span>SIMULASI 2 · SIMULASI UTAMA E-LKPD 3</span>
                    <h3>Simulasi Konduksi Batang Logam Bersambung</h3>
                    <p>
                        Tentukan suhu titik sambungan berdasarkan
                        konduktivitas termal dan suhu ujung masing-masing batang.
                    </p>
                </div>

                <div class="m3-control-grid">
                    <label>
                        Jumlah batang logam
                        <select id="m3-rod-count">
                            <option value="2">2 batang</option>
                            <option value="3" selected>3 batang</option>
                            <option value="4">4 batang</option>
                        </select>
                    </label>
                    <label>
                        Suhu titik ujung batang panas (°C)
                        <input type="number" id="m3-hot-end" value="100">
                    </label>
                </div>

                <div class="m3-rod-inputs" id="m3-rod-inputs">
                    <div class="m3-rod-input">
                        <strong>Batang 1 · sisi panas</strong>
                        <label>Konduktivitas relatif
                            <input type="number" data-rod-k="0" value="6" min="0.01" step="0.1">
                        </label>
                        <label>Suhu ujung (°C)
                            <input type="number" data-rod-t="0" value="100">
                        </label>
                    </div>
                    <div class="m3-rod-input">
                        <strong>Batang 2 · sisi dingin</strong>
                        <label>Konduktivitas relatif
                            <input type="number" data-rod-k="1" value="3" min="0.01" step="0.1">
                        </label>
                        <label>Suhu ujung (°C)
                            <input type="number" data-rod-t="1" value="0">
                        </label>
                    </div>
                    <div class="m3-rod-input">
                        <strong>Batang 3 · sisi dingin</strong>
                        <label>Konduktivitas relatif
                            <input type="number" data-rod-k="2" value="2" min="0.01" step="0.1">
                        </label>
                        <label>Suhu ujung (°C)
                            <input type="number" data-rod-t="2" value="0">
                        </label>
                    </div>
                </div>

                <button class="m3-primary-button" id="m3-calculate-junction">
                    Hitung Suhu Titik Sambungan
                </button>

                <div class="m3-junction-visual" id="m3-junction-visual">
                    <div class="m3-junction-node">
                        <span id="m3-junction-temperature">?</span>
                        <small>Titik sambungan</small>
                    </div>
                </div>

                <div class="m3-result-panel" id="m3-junction-result" aria-live="polite">
                    <p>Atur jumlah batang dan datanya, lalu hitung suhu sambungan.</p>
                </div>
            </article>

            <!-- MATERI KONVEKSI -->
            <article class="m3-material-card">
                <span class="m3-small-label">MATERI 2</span>
                <h3>Perpindahan Kalor secara Konveksi</h3>
                <p>
                    Konveksi adalah perpindahan kalor yang disertai
                    perpindahan partikel zat perantara. Pada zat cair,
                    perbedaan suhu menyebabkan perbedaan massa jenis
                    sehingga terbentuk arus konveksi.
                </p>
                <div class="m3-convection-flow">
                    <div>
                        <span>🔥</span>
                        <strong>Dip anaskan</strong>
                        <small>Suhu naik</small>
                    </div>
                    <span>→</span>
                    <div>
                        <span>↗️</span>
                        <strong>Massa jenis turun</strong>
                        <small>Air bergerak naik</small>
                    </div>
                    <span>→</span>
                    <div>
                        <span>↘️</span>
                        <strong>Air lebih dingin</strong>
                        <small>Bergerak turun</small>
                    </div>
                </div>
            </article>

            <!-- EKSPERIMEN KONVEKSI -->
            <article class="m3-simulation-card">
                <div class="m3-simulation-heading">
                    <span>KEGIATAN 2 · PERCOBAAN SEDERHANA</span>
                    <h3>Eksperimen Arus Konveksi pada Air</h3>
                    <p>
                        Lakukan percobaan sesuai arahan guru menggunakan
                        gelas bening tahan panas, air, pewarna makanan,
                        dan sumber panas.
                    </p>
                </div>

                <div class="m3-experiment-steps">
                    <div><span>01</span><p>Isi gelas bening dengan air dan teteskan pewarna makanan.</p></div>
                    <div><span>02</span><p>Panaskan bagian bawah gelas dengan pengawasan guru.</p></div>
                    <div><span>03</span><p>Amati arah pergerakan pewarna di dalam air.</p></div>
                    <div><span>04</span><p>Bandingkan pengamatan dengan data suhu dan massa jenis.</p></div>
                </div>

                <div class="m3-convection-observation">
                    <h4>Data pengamatan pada E-LKPD 3</h4>
                    <div class="m3-table-scroll">
                        <table>
                            <thead>
                                <tr>
                                    <th>Bagian air</th>
                                    <th>Suhu</th>
                                    <th>Massa jenis</th>
                                    <th>Arah gerak</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Bawah (dekat api)</td>
                                    <td>80°C</td>
                                    <td>972 kg/m³</td>
                                    <td>Ke atas</td>
                                </tr>
                                <tr>
                                    <td>Atas</td>
                                    <td>30°C</td>
                                    <td>996 kg/m³</td>
                                    <td>Ke bawah</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="m3-observation-question">
                        Mengapa air bagian bawah bergerak naik dan air
                        bagian atas bergerak turun? Jelaskan hubungan
                        suhu dan massa jenisnya.
                    </div>
                </div>
            </article>

            <!-- MATERI RADIASI -->
            <article class="m3-material-card">
                <span class="m3-small-label">MATERI 3</span>
                <h3>Perpindahan Kalor secara Radiasi</h3>
                <p>
                    Radiasi adalah perpindahan energi kalor melalui
                    gelombang elektromagnetik dan tidak memerlukan
                    medium perantara. Contohnya panas Matahari yang
                    sampai ke Bumi dan panas api unggun yang terasa
                    dari jarak tertentu.
                </p>
                <div class="m3-radiation-visual">
                    <span>☀️</span>
                    <div class="m3-radiation-rays">〰 〰 〰 〰 〰</div>
                    <span>🌍</span>
                </div>
                <div class="m3-question">
                    Mengapa panas Matahari dapat sampai ke Bumi
                    meskipun ruang di antaranya sebagian besar hampa?
                </div>
            </article>

            <!-- ANALISIS JAKET -->
            <article class="m3-simulation-card">
                <div class="m3-simulation-heading">
                    <span>ANALISIS KASUS ISOLATOR</span>
                    <h3>Menguji Pendapat Lisa dan Ayu</h3>
                    <p>
                        Bandingkan laju kehilangan kalor tubuh sebelum
                        dan sesudah menggunakan jaket.
                    </p>
                </div>
                <div class="m3-jacket-comparison">
                    <div>
                        <span>Tanpa jaket</span>
                        <strong>120 J/s</strong>
                    </div>
                    <div>
                        <span>Dengan jaket</span>
                        <strong>40 J/s</strong>
                    </div>
                    <div>
                        <span>Pengurangan laju kehilangan kalor</span>
                        <strong>80 J/s</strong>
                    </div>
                </div>
                <div class="m3-question">
                    <strong>Analisis:</strong>
                    Apakah jaket menghasilkan kalor baru atau menghambat
                    perpindahan kalor? Jelaskan bagaimana jaket berfungsi
                    sebagai isolator termal.
                </div>
            </article>

            <!-- PANDUAN E-LKPD -->
            <div class="m3-lkpd-guide">
                <strong>📘 Panduan E-LKPD 3</strong>
                <p>
                    Gunakan hasil simulasi konduksi untuk menyelesaikan
                    perhitungan laju kalor dan suhu titik sambungan.
                    Gunakan hasil percobaan konveksi serta analisis kasus
                    jaket untuk menjawab pertanyaan pada E-LKPD 3.
                </p>
            </div>
        </section>

        <!-- TAHAP 4 -->
        <section class="m3-section m3-pbl-section" id="m3-stage4">
            <div class="m3-section-heading">
                <span class="m3-number">05</span>
                <div>
                    <span class="m3-stage-label">TAHAP 4 · PBL</span>
                    <h2>Mengembangkan dan Menyajikan Hasil Karya</h2>
                    <p>Presentasikan hasil penyelidikan kelompok.</p>
                </div>
            </div>

            <div class="m3-presentation-card">
                <h3>Persiapan presentasi kelompok</h3>
                <ul>
                    <li>Jelaskan faktor yang memengaruhi laju konduksi kalor.</li>
                    <li>Tampilkan hasil perhitungan suhu titik sambungan logam.</li>
                    <li>Jelaskan penyebab terjadinya arus konveksi air.</li>
                    <li>Evaluasi pendapat Lisa dan Ayu mengenai fungsi jaket.</li>
                    <li>Sampaikan kesimpulan berdasarkan data penyelidikan.</li>
                </ul>
                <div class="m3-presentation-note">
                    Catat kesimpulan pemecahan masalah pada E-LKPD 3.
                </div>
            </div>
        </section>

        <!-- TAHAP 5 -->
        <section class="m3-section m3-pbl-section" id="m3-stage5">
            <div class="m3-section-heading">
                <span class="m3-number">06</span>
                <div>
                    <span class="m3-stage-label">TAHAP 5 · PBL</span>
                    <h2>Menganalisis dan Mengevaluasi Proses Pemecahan Masalah</h2>
                    <p>Refleksikan hasil penyelidikan dan pemahaman konsep.</p>
                </div>
            </div>

            <div class="m3-reflection-card">
                <h3>Refleksi pembelajaran</h3>
                <label for="m3-reflection-1">
                    1. Apa perbedaan konduksi, konveksi, dan radiasi?
                </label>
                <textarea id="m3-reflection-1" rows="3"
                    placeholder="Tuliskan hasil refleksimu..."></textarea>

                <label for="m3-reflection-2">
                    2. Bagaimana perbedaan massa jenis menyebabkan arus konveksi?
                </label>
                <textarea id="m3-reflection-2" rows="3"
                    placeholder="Tuliskan hasil refleksimu..."></textarea>

                <label for="m3-reflection-3">
                    3. Mengapa pendapat Ayu lebih tepat mengenai fungsi jaket?
                </label>
                <textarea id="m3-reflection-3" rows="3"
                    placeholder="Tuliskan hasil refleksimu..."></textarea>
            </div>

            <div class="m3-evaluation-note">
                <strong>Evaluasi akhir bab</strong>
                <p>
                    Setelah menyelesaikan pertemuan 1, 2, dan 3,
                    peserta didik dapat melanjutkan ke menu
                    Evaluasi Akhir Bab pada website.
                </p>
            </div>
        </section>

        <!-- PENUTUP -->
        <section class="m3-closing-card">
            <span>🎯</span>
            <h2>Seluruh Materi Suhu dan Kalor Telah Dipelajari</h2>
            <p>
                Kamu telah menyelidiki konduksi, konveksi, dan radiasi.
                Gunakan pemahaman tersebut untuk menjelaskan
                perpindahan kalor dalam kehidupan sehari-hari.
            </p>
        </section>

    </div>
    `;
};


/* =========================================================
   INTERAKSI PERTEMUAN 3
========================================================= */

window.initMeeting3Page = function () {
    const $ = (id) => document.getElementById(id);

    /* SIMULASI 1: LAJU KONDUKSI */

    const conductionButton = $("m3-calculate-conduction");

    if (conductionButton) {
        conductionButton.addEventListener("click", () => {
            const k = Number($("m3-glass-k").value);
            const area = Number($("m3-glass-area").value);
            const hot = Number($("m3-glass-hot").value);
            const cold = Number($("m3-glass-cold").value);
            const thicknessCm = Number($("m3-glass-thickness").value);
            const result = $("m3-conduction-result");

            if (
                ![k, area, hot, cold, thicknessCm].every(Number.isFinite) ||
                k <= 0 || area <= 0 || thicknessCm <= 0 || hot < cold
            ) {
                result.innerHTML = "<p>Periksa kembali data. Pastikan semua nilai valid dan suhu sisi panas tidak lebih rendah dari sisi dingin.</p>";
                return;
            }

            const thickness = thicknessCm / 100;
            const deltaT = hot - cold;
            const rate = k * area * deltaT / thickness;

            result.innerHTML = `
                <h4>Hasil perhitungan laju konduksi</h4>
                <div class="m3-result-number">${rate.toLocaleString("id-ID", {maximumFractionDigits: 3})} W</div>
                <div class="m3-result-detail"><span>Perbedaan suhu</span><strong>${deltaT} °C</strong></div>
                <div class="m3-result-detail"><span>Ketebalan bahan</span><strong>${thickness.toFixed(3)} m</strong></div>
                <div class="m3-result-detail"><span>Laju kalor</span><strong>${rate.toFixed(3)} J/s</strong></div>
                <p>Artinya, kalor mengalir melalui kaca dengan laju tersebut pada kondisi yang dimasukkan.</p>
            `;
        });
    }

    /* SIMULASI 2: BATANG LOGAM BERSAMBUNG */

    const rodCount = $("m3-rod-count");
    const rodInputs = $("m3-rod-inputs");

    function renderRodInputs() {
        if (!rodCount || !rodInputs) return;

        const count = Number(rodCount.value);
        const defaults = [
            { k: 6, t: 100, label: "sisi panas" },
            { k: 3, t: 0, label: "sisi dingin" },
            { k: 2, t: 0, label: "sisi dingin" },
            { k: 1.5, t: 0, label: "sisi dingin" }
        ];

        rodInputs.innerHTML = Array.from({ length: count }, (_, i) => `
            <div class="m3-rod-input">
                <strong>Batang ${i + 1} · ${defaults[i].label}</strong>
                <label>Konduktivitas relatif
                    <input type="number" data-rod-k="${i}"
                        value="${defaults[i].k}" min="0.01" step="0.1">
                </label>
                <label>Suhu ujung (°C)
                    <input type="number" data-rod-t="${i}"
                        value="${defaults[i].t}">
                </label>
            </div>
        `).join("");
    }

    if (rodCount) {
        rodCount.addEventListener("change", renderRodInputs);
    }

    const junctionButton = $("m3-calculate-junction");

    if (junctionButton) {
        junctionButton.addEventListener("click", () => {
            const count = Number($("m3-rod-count").value);
            const kInputs = [...document.querySelectorAll("[data-rod-k]")];
            const tInputs = [...document.querySelectorAll("[data-rod-t]")];
            const result = $("m3-junction-result");

            const kValues = kInputs.map(input => Number(input.value));
            const tValues = tInputs.map(input => Number(input.value));

const hotEndInput = $("m3-hot-end");
if (hotEndInput) {
    tValues[0] = Number(hotEndInput.value);
}
            if (
                kValues.length !== count ||
                tValues.length !== count ||
                kValues.some(k => !Number.isFinite(k) || k <= 0) ||
                tValues.some(t => !Number.isFinite(t))
            ) {
                result.innerHTML = "<p>Pastikan seluruh nilai konduktivitas dan suhu ujung diisi dengan benar.</p>";
                return;
            }

            /*
              Asumsi model:
              panjang dan luas penampang batang sama,
              kondisi tunak, dan tidak ada kalor hilang ke lingkungan.
              Pada titik sambungan: jumlah kalor masuk = jumlah kalor keluar.
            */
            const numerator = kValues.reduce(
                (sum, k, i) => sum + k * tValues[i], 0
            );
            const denominator = kValues.reduce(
                (sum, k) => sum + k, 0
            );

            const junctionTemp = numerator / denominator;

            $("m3-junction-temperature").textContent =
                junctionTemp.toFixed(2) + "°C";

            result.innerHTML = `
                <h4>Hasil suhu titik sambungan</h4>
                <div class="m3-result-number">${junctionTemp.toFixed(2)} °C</div>
                <p>Perhitungan berdasarkan keseimbangan laju kalor pada titik sambungan:</p>
                <div class="m3-formula">Σ kᵢ (Tᵢ − Tₛ) = 0</div>
                <div class="m3-result-detail">
                    <span>Jumlah batang</span>
                    <strong>${count} batang</strong>
                </div>
                <div class="m3-result-detail">
                    <span>Jumlah konduktivitas relatif</span>
                    <strong>${denominator.toFixed(2)}</strong>
                </div>
                <p>
                    Model menganggap semua batang memiliki panjang dan
                    luas penampang yang sama serta tidak ada kalor yang
                    hilang ke lingkungan.
                </p>
            `;
        });
    }

    /* REFRESH NAVIGASI ROD */
    renderRodInputs();
};