/* =========================================
   HALAMAN KHUSUS PERTEMUAN 1
   Suhu, Skala Termometer, dan Pemuaian Zat
========================================= */

window.renderMeeting1Page = function (item) {
    return `
        <section class="page-intro">
            <div class="eyebrow">KEGIATAN BELAJAR · PERTEMUAN 01</div>
            <h1>${item.title}</h1>
            <p class="lead">${item.summary}</p>
            <div class="meeting-tags">
                <span class="pill">2 JP · 2 × 45 menit</span>
                <span class="pill">Problem Based Learning</span>
                <span class="pill">Kelas XI</span>
            </div>
        </section>

        <section class="m1-objectives">
            <div class="m1-section-heading">
                <div>
                    <div class="eyebrow">TARGET PEMBELAJARAN</div>
                    <h2>Tujuan Pembelajaran</h2>
                </div>
            </div>
            <div class="m1-objective-grid">
                <article class="m1-objective">
                    <span>01</span>
                    <h3>Memahami suhu</h3>
                    <p>Menjelaskan keterbatasan indra peraba serta prinsip kerja dan kelemahan alat ukur suhu, termasuk pirometer.</p>
                </article>
                <article class="m1-objective">
                    <span>02</span>
                    <h3>Mengukur suhu</h3>
                    <p>Mengonversi skala Celsius, Fahrenheit, Reamur, dan Kelvin serta menentukan suhu pada termometer tak berskala.</p>
                </article>
                <article class="m1-objective">
                    <span>03</span>
                    <h3>Menganalisis pemuaian</h3>
                    <p>Menghitung koefisien muai panjang dan membandingkan pemuaian beberapa jenis logam.</p>
                </article>
            </div>
        </section>

        <section class="m1-timebar">
            <div><strong>90 menit</strong><span>Total pembelajaran</span></div>
            <div><strong>10 menit</strong><span>Pendahuluan</span></div>
            <div><strong>75 menit</strong><span>Lima tahap PBL</span></div>
            <div><strong>5 menit</strong><span>Penutup</span></div>
        </section>

        <!-- 
<!-- TAHAP 1: ORIENTASI MASALAH -->
<section class="m1-section" id="m1-masalah">
    <div class="m1-section-heading">
        <div>
            <div class="eyebrow">TAHAP 1 · 10 MENIT</div>
            <h2>Orientasi Peserta Didik pada Masalah</h2>
            <p>Bacalah permasalahan kontekstual berikut dan identifikasi konsep fisika yang diperlukan untuk menyelesaikannya.</p>
        </div>
    </div>

    <article class="m1-main-problem">
        <div class="m1-problem-top">
            <span class="m1-problem-icon">🔎</span>
            <div>
                <span class="m1-case-label">PERMASALAHAN KONTEKSTUAL</span>
                <h3>Fenomena Suhu dan Pemuaian dalam Kehidupan Nyata</h3>
            </div>
        </div>

        <p>
            Seorang teknisi pabrik peleburan logam menggunakan pirometer
            inframerah untuk mengukur suhu logam cair di dalam tungku dari
            jarak tertentu karena mustahil disentuh langsung. Namun, hasil
            pembacaan pirometer tersebut tiba-tiba meleset dan tidak akurat
            ketika udara di sekitar tungku dipenuhi debu dan asap tebal.
            Di sisi lain, pada siang hari yang terik di Lubuk Pakam, bensin
            yang baru diisi penuh dari tangki penyimpanan bawah tanah SPBU
            tiba-tiba meluap menetes dari tangki mobil, dan batang logam
            tembaga, aluminium, serta besi dengan panjang awal sama memuai
            secara berbeda ketika dipanaskan bersamaan.
        </p>

        <div class="m1-main-question">
            <span>PERTANYAAN PEMANTIK</span>
            <h3>
                Mengapa alat ukur suhu canggih seperti pirometer bisa
                terganggu pembacaannya oleh debu, dan bagaimana cara
                menentukan secara fisika logam mana yang paling cepat
                memuai serta berapa besar koefisien muainya?
            </h3>
        </div>
    </article>

    <div class="m1-section-heading m1-subheading">
        <div>
            <div class="eyebrow">IDENTIFIKASI MASALAH</div>
            <h2>Temukan Permasalahan Utama</h2>
            <p>Perhatikan tiga fenomena yang terdapat dalam permasalahan utama.</p>
        </div>
    </div>

    <div class="m1-case-grid">
        <article class="m1-case">
            <div class="m1-case-icon">🌡️</div>
            <span class="m1-case-label">FENOMENA 01</span>
            <h3>Pengukuran suhu menggunakan pirometer</h3>
            <p>Pirometer inframerah mengalami gangguan pembacaan ketika udara di sekitar tungku dipenuhi debu dan asap.</p>
            <div class="m1-question">
                <strong>Hal yang perlu diselidiki</strong>
                <p>Bagaimana prinsip pengukuran suhu dengan pirometer dan mengapa debu serta asap dapat memengaruhi hasil pengukurannya?</p>
            </div>
        </article>

        <article class="m1-case">
            <div class="m1-case-icon">⛽</div>
            <span class="m1-case-label">FENOMENA 02</span>
            <h3>Bensin meluap dari tangki mobil</h3>
            <p>Bensin yang terisi penuh dapat mengalami pemuaian ketika suhu meningkat pada siang hari yang terik.</p>
            <div class="m1-question">
                <strong>Hal yang perlu diselidiki</strong>
                <p>Bagaimana kenaikan suhu memengaruhi volume bensin dan mengapa zat cair dapat mengalami pemuaian?</p>
            </div>
        </article>

        <article class="m1-case">
            <div class="m1-case-icon">🔩</div>
            <span class="m1-case-label">FENOMENA 03</span>
            <h3>Pemuaian tiga jenis logam</h3>
            <p>Batang tembaga, aluminium, dan besi dengan panjang awal sama mengalami pertambahan panjang yang berbeda ketika dipanaskan.</p>
            <div class="m1-question">
                <strong>Hal yang perlu diselidiki</strong>
                <p>Bagaimana menentukan logam yang memuai paling cepat dan menghitung koefisien muai panjangnya?</p>
            </div>
        </article>
    </div>

    <div class="m1-discussion">
        <h3>Diskusi awal bersama kelompok</h3>
        <p>
            Sebelum menggunakan materi dan simulasi, diskusikan pertanyaan berikut
            secara lisan bersama kelompok.
        </p>
        <ol class="m1-discussion-list">
            <li>Apa saja informasi yang diketahui dari permasalahan tersebut?</li>
            <li>Konsep fisika apa yang perlu dipelajari untuk menjawab permasalahan?</li>
            <li>Bagaimana cara memperoleh data untuk membuktikan dugaan kelompok?</li>
        </ol>
        <div class="m1-note">
            <strong>Petunjuk</strong>
            <p>
                Sampaikan pendapat dan dugaan awal kepada anggota kelompok.
                Hasil penyelidikan akan digunakan untuk menguji dugaan tersebut.
            </p>
        </div>
        
<div class="m1-hypothesis-panel">
    <div class="m1-hypothesis-heading">
        <span>💡</span>
        <div>
            <span class="m1-case-label">FASE 2 · RUMUSAN MASALAH DAN HIPOTESIS</span>
            <h3>Bagaimana dugaan awal kelompokmu?</h3>
            <p>Diskusikan tiga kasus sebelumnya bersama anggota kelompok.</p>
        </div>
    </div>

    <label for="hypothesis-problem">
        A. Rumusan masalah kelompok
    </label>
    <textarea id="hypothesis-problem" rows="4"
        placeholder="Tuliskan pertanyaan atau permasalahan yang ingin diselidiki kelompok..."></textarea>

    <label for="hypothesis-pyrometer">
        B. Dugaan sementara kasus pirometer
    </label>
    <textarea id="hypothesis-pyrometer" rows="3"
        placeholder="Menurut kelompok kami, debu dapat memengaruhi pembacaan pirometer karena..."></textarea>

    <label for="hypothesis-thermometer">
        C. Dugaan sementara kasus termometer dan fluida
    </label>
    <textarea id="hypothesis-thermometer" rows="3"
        placeholder="Menurut kelompok kami, hubungan skala termometer A dan B adalah..."></textarea>

    <label for="hypothesis-expansion">
        D. Dugaan sementara kasus pemuaian
    </label>
    <textarea id="hypothesis-expansion" rows="3"
        placeholder="Menurut kelompok kami, logam yang mengalami pemuaian paling besar adalah... karena..."></textarea>

    <div class="m1-hypothesis-note">
        <strong>Ingat!</strong>
        <p>
            Dugaan sementara tidak harus langsung benar. 
            Kalian akan menguji kebenarannya melalui simulasi dan
            perhitungan pada tahap penyelidikan.
        </p>
    </div>
</div>

    </div>
</section>


        <!-- TAHAP 2: ORGANISASI -->
        <section class="m1-section" id="m1-organisasi">
            <div class="m1-section-heading">
                <div>
                    <div class="eyebrow">TAHAP 2 · 10 MENIT</div>
                    <h2>Mengorganisasikan Peserta Didik untuk Belajar</h2>
                    <p>Bentuk kelompok heterogen beranggotakan 5–6 orang dan tentukan pembagian tugas.</p>
                </div>
            </div>

            <div class="m1-role-grid">
                <div><strong>Operator</strong><p>Menjalankan simulasi pada website.</p></div>
                <div><strong>Pengolah data</strong><p>Mencatat data dan melakukan perhitungan.</p></div>
                <div><strong>Penulis</strong><p>Mengisi hasil penyelidikan pada E-LKPD.</p></div>
                <div><strong>Penyaji</strong><p>Menyampaikan hasil diskusi kelompok.</p></div>
            </div>

            <div class="m1-note">
                <strong>Petunjuk kerja</strong>
                <p>Baca materi, jalankan ketiga simulasi, catat hasil pengamatan, lalu gunakan data tersebut untuk menyelesaikan E-LKPD 1.</p>
            </div>
        </section>

        <!-- TAHAP 3: PENYELIDIKAN -->
        <section class="m1-section" id="m1-penyelidikan">
            <div class="m1-section-heading">
                <div>
                    <div class="eyebrow">TAHAP 3 · 30 MENIT</div>
                    <h2>Membimbing Penyelidikan</h2>
                    <p>Pelajari konsep berikut dan lakukan simulasi secara berurutan.</p>
                </div>
            </div>

            <article class="m1-material">
                <span class="m1-material-number">MATERI 01</span>
                <h3>Konsep suhu dan pengukuran suhu</h3>
                <p>Suhu merupakan besaran fisika yang menunjukkan derajat panas atau dinginnya suatu benda. Suhu berkaitan dengan energi kinetik rata-rata partikel penyusun benda.</p>
                <p>Ketika suhu meningkat, gerak partikel pada umumnya menjadi lebih cepat. Karena itu, suhu tidak dapat ditentukan secara akurat hanya dengan mengandalkan indra peraba.</p>

                <div class="m1-concept-box">
                    <strong>Mengapa indra peraba tidak akurat?</strong>
                    <p>Indra peraba memberikan sensasi panas atau dingin yang bersifat relatif. Dua tangan yang sebelumnya berada pada suhu berbeda dapat merasakan air bersuhu sama secara berbeda.</p>
                </div>

                <h4>Simulasi 1 · Gerak partikel</h4>
                <p>Geser pengatur suhu dan amati perubahan gerak partikel.</p>

                <div class="m1-simulation">
                    <div class="m1-sim-top">
                        <div><span class="m1-sim-label">SUHU SIMULASI</span><strong id="particle-temp">25°C</strong></div>
                        <span class="m1-live">SIMULASI AKTIF</span>
                    </div>
                    <input type="range" id="particle-slider" min="0" max="100" value="25">
                    <div class="m1-range-labels"><span>Rendah</span><span>Tinggi</span></div>
                    <div class="particle-field" id="particle-field">
                        ${Array.from({ length: 18 }, (_, i) => `<span class="particle-dot" style="--i:${i}"></span>`).join("")}
                    </div>
                    <p class="m1-sim-caption" id="particle-description">Pada suhu rendah, partikel bergerak relatif lebih lambat.</p>
                </div>

                <h4>Termometer dan pirometer</h4>
                <p>Termometer digunakan untuk mengukur suhu melalui perubahan sifat fisis yang terukur, misalnya perubahan volume zat cair atau perubahan hambatan listrik. Pirometer inframerah mengukur suhu berdasarkan radiasi inframerah yang dipancarkan benda, sehingga dapat digunakan untuk benda bersuhu sangat tinggi tanpa menyentuhnya secara langsung.</p>
                <p>Jalur pengukuran pirometer dapat terganggu oleh debu, asap, atau penghalang lain. Kondisi tersebut dapat memengaruhi radiasi inframerah yang diterima sensor.</p>
            </article>

            <article class="m1-material">
                <span class="m1-material-number">MATERI 02</span>
                <h3>Skala termometer dan konversi suhu</h3>
                <p>Empat skala suhu yang umum digunakan adalah Celsius, Reamur, Fahrenheit, dan Kelvin.</p>

                <div class="m1-formula-grid">
                    <div><strong>Celsius ke Reamur</strong><code>R = 4/5 × C</code></div>
                    <div><strong>Celsius ke Fahrenheit</strong><code>F = (9/5 × C) + 32</code></div>
                    <div><strong>Celsius ke Kelvin</strong><code>K = C + 273,15</code></div>
                    <div><strong>Hubungan umum</strong><code>C/5 = R/4 = (F−32)/9 = (K−273,15)/5</code></div>
                </div>

                <h4>Kalkulator konversi suhu</h4>
                <div class="m1-calculator">
                    <label for="convert-celsius">Masukkan suhu dalam Celsius (°C)</label>
                    <input type="number" id="convert-celsius" value="25">
                    <button class="btn btn-primary" id="convert-button">Konversi suhu</button>
                    <div class="m1-result-grid" id="convert-result">
                        <div><span>Reamur</span><strong>20 °R</strong></div>
                        <div><span>Fahrenheit</span><strong>77 °F</strong></div>
                        <div><span>Kelvin</span><strong>298,15 K</strong></div>
                    </div>
                </div>
                
<div class="m1-fluid-simulation">
    <div class="m1-fluid-heading">
        <span class="m1-case-label">SIMULASI KALIBRASI TERMOMETER</span>
        <h4>Pengukuran Suhu Fluida dengan Termometer A dan B</h4>
        <p>
            Amati hubungan antara skala Celsius pada termometer A
            dan skala X pada termometer B.
        </p>
    </div>

    <div class="m1-fluid-controls">
        <label>
            Pilih kondisi fluida
            <select id="fluid-condition">
                <option value="freezing">Titik beku air (Fluida X)</option>
                <option value="boiling">Titik didih air (Fluida Y)</option>
                <option value="test">Fluida Z (Uji)</option>
                <option value="room">Suhu ruangan (50°F)</option>
                <option value="custom">Suhu uji sendiri</option>
            </select>
        </label>

        <label>
            Suhu termometer A (°C)
            <input type="number" id="fluid-celsius" value="0">
        </label>
    </div>

    <div class="m1-thermometer-display">
        <div class="m1-thermometer">
            <span>TERMOMETER A</span>
            <strong id="fluid-display-a">0°C</strong>
            <small>Skala Celsius</small>
        </div>
        <div class="m1-thermometer">
            <span>TERMOMETER B</span>
            <strong id="fluid-display-b">−10°X</strong>
            <small>Skala X</small>
        </div>
    </div>

    <button type="button" class="btn btn-primary" id="fluid-calculate">
        Hitung hasil pengukuran
    </button>

    <div class="m1-fluid-results" id="fluid-results" aria-live="polite">
        <div><span>Skala Reamur</span><strong>0°R</strong></div>
        <div><span>Skala Fahrenheit</span><strong>32°F</strong></div>
        <div><span>Skala X</span><strong>−10°X</strong></div>
    </div>

    <div class="m1-fluid-explanation" id="fluid-explanation">
        Titik beku air digunakan sebagai salah satu titik tetap
        dalam menentukan hubungan kedua skala termometer.
    </div>
</div>

                <h4>Simulasi 2 · Kalibrasi termometer tak berskala</h4>
                <p>Termometer memiliki dua titik tetap. Masukkan nilai titik bawah, titik atas, dan angka yang ditunjukkan termometer untuk mengetahui suhu sebenarnya.</p>

                <div class="m1-calibration">
                    <div class="m1-calibration-inputs">
                        <label>Titik bawah (°C)<input type="number" id="cal-low" value="0"></label>
                        <label>Titik atas (°C)<input type="number" id="cal-high" value="100"></label>
                        <label>Angka terbaca<input type="number" id="cal-reading" value="40"></label>
                    </div>
                    <button class="btn btn-primary" id="calibrate-button">Hitung suhu</button>
                    <div class="m1-cal-result" id="cal-result">Suhu yang ditunjukkan: <strong>40°C</strong></div>
                    <p class="m1-hint">Prinsip skala linier: (X − X bawah) / (X atas − X bawah) = (T − 0) / 100.</p>
                </div>
            </article>

            <article class="m1-material">
                <span class="m1-material-number">MATERI 03</span>
                <h3>Pemuaian zat</h3>
                <p>Pemuaian merupakan bertambahnya ukuran suatu benda akibat kenaikan suhu. Setiap bahan memiliki karakteristik pemuaian yang berbeda.</p>

                <div class="m1-formula-grid">
                    <div><strong>Pemuaian panjang</strong><code>ΔL = L₀ × α × ΔT</code></div>
                    <div><strong>Panjang akhir</strong><code>L = L₀ + ΔL</code></div>
                    <div><strong>Pemuaian luas</strong><code>ΔA = A₀ × β × ΔT</code></div>
                    <div><strong>Pemuaian volume</strong><code>ΔV = V₀ × γ × ΔT</code></div>
                </div>

                <div class="m1-concept-box">
                    <strong>Keterangan rumus</strong>
                    <p>ΔL = perubahan panjang, L₀ = panjang awal, α = koefisien muai panjang, dan ΔT = perubahan suhu. Untuk bahan isotropik, β ≈ 2α dan γ ≈ 3α.</p>
                </div>



                <h4>Simulasi 3 · Perbandingan pemuaian logam</h4>
                <p>Pilih logam, tentukan panjang awal, dan atur kenaikan suhu. Bandingkan hasilnya.</p>

                <div class="m1-simulation">
                    <div class="m1-metal-controls">
                        <label>Jenis logam
                            <select id="metal-type">
                                <option value="aluminium">Aluminium</option>
                                <option value="besi">Besi</option>
                                <option value="tembaga">Tembaga</option>
                            </select>
                        </label>
                        <label>Panjang awal (meter)
                            <input type="number" id="metal-length" value="1" min="0.1" step="0.1">
                        </label>
                    </div>
                    <label class="m1-slider-label">Kenaikan suhu: <strong id="metal-temp-label">100°C</strong></label>
                    <input type="range" id="metal-temp" min="0" max="500" step="10" value="100">
                    <div class="m1-metal-visual">
                        <div class="m1-metal-bar" id="metal-bar"></div>
                        <span id="metal-visual-label">Aluminium</span>
                    </div>
                    <div class="m1-result-grid" id="metal-result">
                        <div><span>Koefisien muai (α)</span><strong>23 × 10⁻⁶ /°C</strong></div>
                        <div><span>Pertambahan panjang</span><strong>2,30 mm</strong></div>
                        <div><span>Panjang akhir</span><strong>1,00230 m</strong></div>
                    </div>
                    <div class="m1-comparison">
                        <strong>Perbandingan tiga logam</strong>
                        <div id="metal-comparison"></div>
                    </div>
                </div>
            </article>

            <div class="m1-note">
                <strong>Catatan penyelidikan</strong>
                <p>Nilai koefisien muai pada simulasi merupakan nilai pendekatan untuk keperluan pembelajaran. Hasil pemuaian dihitung dengan asumsi perubahan suhu dan kondisi bahan seragam.</p>
            </div>
        </section>

        <!-- TAHAP 4: HASIL KARYA -->
        <section class="m1-section" id="m1-presentasi">
            <div class="m1-section-heading">
                <div>
                    <div class="eyebrow">TAHAP 4 · 15 MENIT</div>
                    <h2>Mengembangkan dan Menyajikan Hasil Karya</h2>
                    <p>Gunakan hasil simulasi dan perhitungan untuk menyusun kesimpulan kelompok.</p>
                </div>
            </div>

            <div class="m1-presentation">
                <h3>Panduan presentasi kelompok</h3>
                <ol>
                    <li>Jelaskan penyebab gangguan pembacaan pirometer.</li>
                    <li>Tunjukkan cara menentukan suhu menggunakan prinsip skala linier.</li>
                    <li>Bandingkan pertambahan panjang aluminium, besi, dan tembaga.</li>
                    <li>Sampaikan bukti perhitungan dan kesimpulan kelompok.</li>
                </ol>
                <label for="m1-conclusion">Kesimpulan hasil penyelidikan</label>
                <textarea id="m1-conclusion" rows="4" placeholder="Tuliskan hasil penyelidikan dan kesimpulan kelompok di sini..."></textarea>
            </div>
        </section>

        
<!-- PANDUAN LKPD CETAK -->
<section class="m1-section" id="m1-lkpd">
    <div class="m1-section-heading">
        <div>
            <div class="eyebrow">LEMBAR KERJA PESERTA DIDIK</div>
            <h2>Panduan Penyelidikan LKPD 1</h2>
            <p>
                Gunakan website sebagai media penyelidikan dan kerjakan
                pertanyaan pada LKPD cetak yang dibagikan oleh guru.
            </p>
        </div>
    </div>

    <div class="m1-worksheet">
        <div class="m1-worksheet-banner">
            <span class="m1-worksheet-icon">📘</span>
            <div>
                <span class="m1-case-label">LKPD PERTEMUAN 1</span>
                <h3>Suhu, Skala Termometer, dan Pemuaian Zat</h3>
                <p>Media digital sebagai pendukung kegiatan penyelidikan kelompok.</p>
            </div>
        </div>

        <div class="m1-print-instruction">
            <h3>Petunjuk pengerjaan</h3>
            <ol>
                <li>Siapkan LKPD cetak yang telah dibagikan oleh guru.</li>
                <li>Bacalah setiap petunjuk kegiatan pada LKPD.</li>
                <li>Pelajari materi yang tersedia pada website.</li>
                <li>Jalankan simulasi sesuai petunjuk penyelidikan.</li>
                <li>Amati perubahan yang terjadi dan catat data yang diperoleh.</li>
                <li>Gunakan data hasil simulasi untuk menjawab pertanyaan pada LKPD cetak.</li>
                <li>Diskusikan jawaban bersama anggota kelompok.</li>
                <li>Siapkan hasil penyelidikan untuk dipresentasikan.</li>
            </ol>
        </div>

        <div class="m1-investigation-list">
            <h3>Kegiatan penyelidikan</h3>

            <article class="m1-investigation-item">
                <span>01</span>
                <div>
                    <h4>Penyelidikan gerak partikel</h4>
                    <p>
                        Atur suhu pada simulasi gerak partikel. Amati perbedaan
                        gerakan partikel ketika suhu rendah dan suhu tinggi.
                    </p>
                    <small>Catat hasil pengamatan pada LKPD cetak.</small>
                    <button class="m1-go-button" data-scroll-target="m1-penyelidikan">
                        Buka simulasi →
                    </button>
                </div>
            </article>

            <article class="m1-investigation-item">
                <span>02</span>
                <div>
                    <h4>Penyelidikan kalibrasi termometer</h4>
                    <p>
                        Gunakan simulasi kalibrasi untuk mengubah nilai titik
                        tetap bawah, titik tetap atas, dan angka yang terbaca.
                        Tentukan suhu berdasarkan prinsip skala linier.
                    </p>
                    <small>Catat data dan langkah perhitungan pada LKPD cetak.</small>
                    <button class="m1-go-button" data-scroll-target="m1-penyelidikan">
                        Buka simulasi →
                    </button>
                </div>
            </article>

            <article class="m1-investigation-item">
                <span>03</span>
                <div>
                    <h4>Penyelidikan pemuaian logam</h4>
                    <p>
                        Pilih aluminium, besi, dan tembaga. Atur panjang awal
                        serta kenaikan suhu, kemudian bandingkan pertambahan
                        panjang ketiga logam.
                    </p>
                    <small>Catat hasil perbandingan dan perhitungan pada LKPD cetak.</small>
                    <button class="m1-go-button" data-scroll-target="m1-penyelidikan">
                        Buka simulasi →
                    </button>
                </div>
            </article>
        </div>

        <div class="m1-lkpd-reminder">
            <strong>Perlu diingat</strong>
            <p>
                Website ini tidak menggantikan LKPD cetak. Seluruh jawaban,
                tabel pengamatan, perhitungan, dan kesimpulan ditulis pada
                lembar LKPD yang dibagikan guru.
            </p>
        </div>
    </div>
</section>


        <!-- TAHAP 5: EVALUASI -->
        <section class="m1-section" id="m1-evaluasi">
            <div class="m1-section-heading">
                <div>
                    <div class="eyebrow">TAHAP 5 · 10 MENIT</div>
                    <h2>Menganalisis dan Mengevaluasi</h2>
                    <p>Kerjakan kuis untuk memeriksa pemahamanmu setelah penyelidikan.</p>
                </div>
            </div>

            <div class="m1-quiz" id="m1-quiz">
                <div class="m1-quiz-head">
                    <div><span class="m1-sim-label">KUIS PERTEMUAN 1</span><h3>Uji Pemahaman</h3></div>
                    <span class="m1-quiz-count" id="quiz-count">0 / 5 dijawab</span>
                </div>

                <form id="m1-quiz-form">
                    <div id="m1-questions"></div>
                    <button type="submit" class="btn btn-primary">Periksa jawaban</button>
                </form>
                <div class="m1-quiz-result" id="m1-quiz-result" aria-live="polite"></div>
            </div>
        </section>

        <section class="m1-closing">
            <div>
                <div class="eyebrow">REFLEKSI · 5 MENIT</div>
                <h2>Apa yang kamu pelajari hari ini?</h2>
                <p>Sampaikan satu konsep yang paling kamu pahami dan satu hal yang masih ingin kamu pelajari.</p>
            </div>
            <textarea id="m1-reflection" rows="3" placeholder="Tuliskan refleksimu..."></textarea>
            <button class="btn btn-light" id="m1-finish">Selesaikan Pertemuan 1</button>
            <p id="m1-finish-message" class="m1-finish-message"></p>
        </section>
    `;
};


/* =========================================
   FUNGSI INTERAKTIF PERTEMUAN 1
========================================= */

window.initMeeting1Page = function () {
    const $ = (id) => document.getElementById(id);

    /* SIMULASI GERAK PARTIKEL */
    const particleSlider = $("particle-slider");

    function updateParticles() {
        const temp = Number(particleSlider.value);
        $("particle-temp").textContent = `${temp}°C`;

        const speed = 2.8 - (temp / 100) * 2.3;
        document.querySelectorAll(".particle-dot").forEach((dot, i) => {
            dot.style.animationDuration = `${speed + (i % 4) * 0.12}s`;
            dot.style.transform = `translate(${(temp / 100) * ((i % 3) * 8 - 8)}px, ${(temp / 100) * ((i % 4) * 7 - 10)}px)`;
        });

        $("particle-description").textContent =
            temp < 35
                ? "Pada suhu rendah, partikel bergerak relatif lebih lambat."
                : temp < 70
                ? "Ketika suhu meningkat, gerak partikel menjadi semakin cepat."
                : "Pada suhu tinggi, partikel bergerak lebih cepat dan energi kinetik rata-ratanya meningkat.";
    }

    particleSlider.addEventListener("input", updateParticles);
    updateParticles();


    /* KALKULATOR KONVERSI SUHU */
    $("convert-button").addEventListener("click", () => {
        const c = Number($("convert-celsius").value);

        if (!Number.isFinite(c) || $("convert-celsius").value === "") {
            alert("Masukkan nilai suhu Celsius terlebih dahulu.");
            return;
        }

        const r = c * 4 / 5;
        const f = c * 9 / 5 + 32;
        const k = c + 273.15;

        $("convert-result").innerHTML = `
            <div><span>Reamur</span><strong>${r.toFixed(2)} °R</strong></div>
            <div><span>Fahrenheit</span><strong>${f.toFixed(2)} °F</strong></div>
            <div><span>Kelvin</span><strong>${k.toFixed(2)} K</strong></div>
        `;
    });


    /* SIMULASI KALIBRASI TERMOMETER */
    $("calibrate-button").addEventListener("click", () => {
        const low = Number($("cal-low").value);
        const high = Number($("cal-high").value);
        const reading = Number($("cal-reading").value);

        if (
            $("cal-low").value === "" ||
            $("cal-high").value === "" ||
            $("cal-reading").value === "" ||
            high === low
        ) {
            $("cal-result").textContent = "Periksa kembali nilai yang dimasukkan. Titik bawah dan titik atas harus berbeda.";
            return;
        }

        const temp = ((reading - low) / (high - low)) * 100;

        $("cal-result").innerHTML =
            `Suhu yang ditunjukkan: <strong>${temp.toFixed(2)}°C</strong>`;
    });
    
    /* KUIS INTERAKTIF */
    const questions = [
        {
            q: "Mengapa indra peraba tidak dapat digunakan sebagai alat ukur suhu yang akurat?",
            options: [
                "Karena indra peraba hanya dapat merasakan benda padat",
                "Karena sensasi panas dan dingin bersifat relatif",
                "Karena kulit tidak dapat menerima kalor",
                "Karena semua benda memiliki suhu yang sama"
            ],
            answer: 1,
            explanation: "Sensasi panas dan dingin dipengaruhi kondisi awal kulit, sehingga tidak memberikan hasil pengukuran suhu yang objektif."
        },
        {
            q: "Salah satu penyebab pembacaan pirometer inframerah terganggu adalah ...",
            options: [
                "Warna layar alat",
                "Panjang kabel alat",
                "Debu dan asap pada jalur pengukuran",
                "Bentuk pegangan alat"
            ],
            answer: 2,
            explanation: "Debu dan asap dapat mengganggu radiasi inframerah yang diterima sensor."
        },
        {
            q: "Suhu 100°C setara dengan ...",
            options: [
                "80°R",
                "100°R",
                "180°R",
                "212°R"
            ],
            answer: 0,
            explanation: "R = 4/5 × 100 = 80°R."
        },
        {
            q: "Sebuah termometer memiliki titik bawah 10 dan titik atas 110. Jika terbaca 60, suhu Celsiusnya adalah ...",
            options: [
                "40°C",
                "50°C",
                "60°C",
                "70°C"
            ],
            answer: 1,
            explanation: "T = (60 − 10) / (110 − 10) × 100 = 50°C."
        },
        {
            q: "Tiga batang logam memiliki panjang awal dan kenaikan suhu sama. Logam dengan koefisien muai panjang terbesar akan ...",
            options: [
                "Mengalami pertambahan panjang terkecil",
                "Tidak mengalami pemuaian",
                "Mengalami pertambahan panjang terbesar",
                "Selalu mengalami penyusutan"
            ],
            answer: 2,
            explanation: "Berdasarkan ΔL = L₀ × α × ΔT, semakin besar α maka semakin besar pertambahan panjangnya."
        }
    ];

    $("m1-questions").innerHTML = questions.map((q, i) => `
        <article class="m1-question-item">
            <h4>${i + 1}. ${q.q}</h4>
            ${q.options.map((option, j) => `
                <label class="m1-option">
                    <input type="radio" name="question-${i}" value="${j}">
                    <span>${String.fromCharCode(65 + j)}. ${option}</span>
                </label>
            `).join("")}
            <div class="m1-question-explanation" id="explanation-${i}"></div>
        </article>
    `).join("");

    $("m1-quiz-form").addEventListener("change", () => {
        const answered = questions.filter((q, i) =>
            document.querySelector(`input[name="question-${i}"]:checked`)
        ).length;

        $("quiz-count").textContent = `${answered} / ${questions.length} dijawab`;
    });

    $("m1-quiz-form").addEventListener("submit", (event) => {
        event.preventDefault();

        let score = 0;
        let unanswered = 0;

        questions.forEach((q, i) => {
            const selected = document.querySelector(`input[name="question-${i}"]:checked`);
            const explanation = $(`explanation-${i}`);

            if (!selected) {
                unanswered++;
                explanation.innerHTML = `<span class="incorrect">Belum dijawab.</span> ${q.explanation}`;
                return;
            }

            const correct = Number(selected.value) === q.answer;
            if (correct) score++;

            explanation.innerHTML = `
                <span class="${correct ? "correct" : "incorrect"}">
                    ${correct ? "Benar." : "Belum tepat."}
                </span>
                ${q.explanation}
            `;
        });

        const finalScore = Math.round(score / questions.length * 100);

        $("m1-quiz-result").innerHTML = `
            <strong>Skor kamu: ${finalScore}/100</strong>
            <p>${score} jawaban benar dari ${questions.length} soal.</p>
            ${unanswered ? `<p>Masih ada ${unanswered} soal yang belum dijawab.</p>` : ""}
        `;
    });


    /* REFLEKSI DAN PENYELESAIAN */
    $("m1-finish").addEventListener("click", () => {
        const reflection = $("m1-reflection").value.trim();

        if (!reflection) {
            $("m1-finish-message").textContent = "Isi refleksi terlebih dahulu sebelum menyelesaikan pertemuan.";
            return;
        }

        $("m1-finish-message").textContent =
            "Refleksi berhasil diisi. Diskusikan hasil pembelajaran bersama guru.";
    });
};
