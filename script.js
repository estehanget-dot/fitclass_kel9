
document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // 1. ANIMASI TEKS BERANDA
    // ==================================

    const heroTitle = document.querySelector("#beranda h2");

    const slogans = [
        "Sehat, Aktif, dan Penuh Semangat",
        "Bangun Tubuh, Bangun Percaya Diri",
        "Mulai Perubahanmu Hari Ini!"
    ];

    let sloganIndex = 0;

    if (heroTitle) {
        setInterval(() => {
            heroTitle.classList.add("text-change");

            setTimeout(() => {
                sloganIndex = (sloganIndex + 1) % slogans.length;
                heroTitle.textContent = slogans[sloganIndex];
                heroTitle.classList.remove("text-change");
            }, 300);

        }, 3500);
    }


    // ==================================
    // 2. SAPAAN DAN JAM DIGITAL
    // ==================================

    const heroContent = document.querySelector("#beranda .hero-content");

    if (heroContent) {
        const clock = document.createElement("div");
        clock.className = "gym-clock";
        heroContent.prepend(clock);

        function updateClock() {
            const now = new Date();
            const hour = now.getHours();

            let greeting = "Selamat malam";

            if (hour >= 4 && hour < 11) greeting = "Selamat pagi";
            else if (hour >= 11 && hour < 15) greeting = "Selamat siang";
            else if (hour >= 15 && hour < 18) greeting = "Selamat sore";

            clock.textContent =
                greeting + " | " +
                now.toLocaleTimeString("id-ID");
        }

        updateClock();
        setInterval(updateClock, 1000);
    }


    // ==================================
    // 3. FILTER KELAS OLAHRAGA
    // ==================================

    const courseSection = document.querySelector("#kelas-olahraga");
    const courseColumn = courseSection?.querySelector(".kolom");

    if (courseColumn) {
        const filterContainer = document.createElement("div");
        filterContainer.className = "course-filter";

        filterContainer.innerHTML = `
            <h3>Temukan Olahraga Favoritmu</h3>

            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="Semua">Semua</button>
                <button class="filter-btn" data-filter="Fitness">Fitness</button>
                <button class="filter-btn" data-filter="Yoga">Yoga</button>
                <button class="filter-btn" data-filter="Zumba">Zumba</button>
                <button class="filter-btn" data-filter="Cardio">Cardio</button>
            </div>
        `;

        courseColumn.appendChild(filterContainer);

        const courseParagraphs = courseColumn.querySelectorAll("p");
        const filterButtons = filterContainer.querySelectorAll(".filter-btn");

        filterButtons.forEach(button => {
            button.addEventListener("click", () => {

                filterButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");

                const category = button.dataset.filter;

                courseParagraphs.forEach(paragraph => {
                    const name = paragraph.querySelector("b");

                    if (!name) return;

                    const visible =
                        category === "Semua" ||
                        name.textContent.trim() === category;

                    paragraph.style.display = visible ? "block" : "none";
                });
            });
        });
    }


    // ==================================
    // 4. HITUNG MUNDUR PROMO
    // ==================================

    const packageSection = document.querySelector("#package .tengah");

    if (packageSection) {
        const promo = document.createElement("div");
        promo.className = "promo-box";

        promo.innerHTML = `
            <span>SPECIAL OFFER</span>
            <h3>Promo Akhir Tahun!</h3>
            <p>Dapatkan kesempatan memulai hidup sehat bersama FitClass.</p>

            <div class="countdown">
                <div><strong id="days">00</strong><small>Hari</small></div>
                <div><strong id="hours">00</strong><small>Jam</small></div>
                <div><strong id="minutes">00</strong><small>Menit</small></div>
                <div><strong id="seconds">00</strong><small>Detik</small></div>
            </div>
        `;

        packageSection.appendChild(promo);

        const promoEnd = new Date("2026-12-31T23:59:59+07:00").getTime();

        function updateCountdown() {
            const distance = promoEnd - Date.now();

            if (distance <= 0) {
                promo.querySelector("h3").textContent = "Promo Telah Berakhir";
                promo.querySelector(".countdown").style.display = "none";
                return;
            }

            document.getElementById("days").textContent =
                Math.floor(distance / 86400000);

            document.getElementById("hours").textContent =
                Math.floor((distance % 86400000) / 3600000);

            document.getElementById("minutes").textContent =
                Math.floor((distance % 3600000) / 60000);

            document.getElementById("seconds").textContent =
                Math.floor((distance % 60000) / 1000);
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }


    // ==================================
    // 5. EFEK KARTU PAKET
    // ==================================

    document.querySelectorAll(".package-card").forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("card-hover");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("card-hover");
        });

    });


    // ==================================
    // 6. FORMULIR PENDAFTARAN BERTAHAP
    // ==================================

    const modal = document.createElement("div");
    modal.id = "registrationModal";

    modal.innerHTML = `
        <div class="registration-box">

            <button type="button" class="close-modal">&times;</button>

            <div class="form-heading">
                <span>FITCLASS MEMBERSHIP</span>
                <h2>Join Our Community!</h2>
                <p>Mulai perjalanan sehatmu bersama kami.</p>
            </div>

            <div class="progress-area">
                <div class="progress-line">
                    <div id="progressFill"></div>
                </div>

                <div class="progress-label">
                    <span>Data Diri</span>
                    <span>Pilihan</span>
                    <span>Selesai</span>
                </div>
            </div>

            <form id="gymForm">

                <div class="form-step active" data-step="1">
                    <h3>Kenalan dulu, yuk!</h3>

                    <label>Nama Lengkap</label>
                    <input type="text" id="memberName"
                        placeholder="Nama lengkap kamu" required>

                    <label>Nomor Handphone</label>
                    <input type="tel" id="memberPhone"
                        placeholder="08xxxxxxxxxx" required>

                    <label>Email</label>
                    <input type="email" id="memberEmail"
                        placeholder="nama@email.com" required>

                    <button type="button" class="next-btn">
                        Lanjutkan →
                    </button>
                </div>

                <div class="form-step" data-step="2">
                    <h3>Pilih latihan favoritmu</h3>

                    <label>Kelas Olahraga</label>
                    <select id="memberClass" required>
                        <option value="">Pilih kelas</option>
                        <option>Fitness</option>
                        <option>Yoga</option>
                        <option>Zumba</option>
                        <option>Cardio</option>
                    </select>

                    <label>Paket Keanggotaan</label>
                    <select id="memberPackage" required>
                        <option value="">Pilih paket</option>
                        <option value="Basic Package">Basic - Rp150.000</option>
                        <option value="Standard Package">Standard - Rp200.000</option>
                        <option value="Premium Package">Premium - Rp300.000</option>
                    </select>

                    <div class="form-navigation">
                        <button type="button" class="back-btn">← Kembali</button>
                        <button type="button" class="next-btn">Lanjutkan →</button>
                    </div>
                </div>

                <div class="form-step" data-step="3">
                    <h3>Periksa pendaftaranmu</h3>

                    <div id="registrationSummary"></div>

                    <div class="form-navigation">
                        <button type="button" class="back-btn">← Kembali</button>
                        <button type="submit" class="submit-btn">
                            Konfirmasi Pendaftaran
                        </button>
                    </div>
                </div>

            </form>
        </div>
    `;

    document.body.appendChild(modal);

    const steps = modal.querySelectorAll(".form-step");
    const progress = document.getElementById("progressFill");

    let currentStep = 0;

    function showStep(index) {
        steps.forEach((step, i) => {
            step.classList.toggle("active", i === index);
        });

        currentStep = index;
        progress.style.width = ((index + 1) / 3 * 100) + "%";
    }

    function openModal(selectedPackage = "") {
        modal.classList.add("open");
        document.body.style.overflow = "hidden";

        if (selectedPackage) {
            document.getElementById("memberPackage").value = selectedPackage;
        }

        showStep(0);
    }

    function closeModal() {
        modal.classList.remove("open");
        document.body.style.overflow = "";
    }

    // Tombol navigasi
    const courseButton = document.getElementById("courseButton");

    if (courseButton) {
        courseButton.addEventListener("click", e => {
            e.preventDefault();
            openModal();
        });
    }

    // Link daftar kelas di navbar menuju daftar.html,
    // jadi tidak perlu mencari signupButton di halaman ini.

    modal.querySelector(".close-modal").addEventListener("click", closeModal);

    modal.addEventListener("click", e => {
        if (e.target === modal) closeModal();
    });

    // Tombol lanjut
    modal.querySelectorAll(".next-btn").forEach(button => {
        button.addEventListener("click", () => {

            const inputs = steps[currentStep].querySelectorAll("input, select");

            for (const input of inputs) {
                if (!input.checkValidity()) {
                    input.reportValidity();
                    return;
                }
            }

            if (currentStep === 0) {
                const phone = document.getElementById("memberPhone").value.trim();

                if (!/^[0-9+\-\s]{10,16}$/.test(phone)) {
                    alert("Nomor HP tidak valid!");
                    return;
                }
            }

            if (currentStep === 1) {
                createSummary();
            }

            showStep(currentStep + 1);
        });
    });

    // Tombol kembali
    modal.querySelectorAll(".back-btn").forEach(button => {
        button.addEventListener("click", () => {
            showStep(currentStep - 1);
        });
    });

    // Ringkasan pendaftaran
    function createSummary() {
        const name = document.getElementById("memberName").value;
        const phone = document.getElementById("memberPhone").value;
        const email = document.getElementById("memberEmail").value;
        const gymClass = document.getElementById("memberClass").value;
        const packageName = document.getElementById("memberPackage").value;

        document.getElementById("registrationSummary").innerHTML = `
            <div class="summary-item">
                <span>Nama</span>
                <strong>${escapeHTML(name)}</strong>
            </div>

            <div class="summary-item">
                <span>Nomor HP</span>
                <strong>${escapeHTML(phone)}</strong>
            </div>

            <div class="summary-item">
                <span>Email</span>
                <strong>${escapeHTML(email)}</strong>
            </div>

            <div class="summary-item">
                <span>Kelas</span>
                <strong>${escapeHTML(gymClass)}</strong>
            </div>

            <div class="summary-item">
                <span>Paket</span>
                <strong>${escapeHTML(packageName)}</strong>
            </div>
        `;
    }

    function escapeHTML(value) {
        return value.replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    // Submit
    document.getElementById("gymForm").addEventListener("submit", e => {
        e.preventDefault();

        closeModal();

        showToast(
            "Pendaftaran Berhasil!",
            "Terima kasih telah bergabung bersama FitClass."
        );

        e.target.reset();
        showStep(0);
    });


    // ==================================
    // 7. NOTIFIKASI MODERN
    // ==================================

    function showToast(title, message) {
        const toast = document.createElement("div");
        toast.className = "gym-toast";

        toast.innerHTML = `
            <div class="toast-icon">✓</div>
            <div>
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
        `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.classList.add("toast-show");
        }, 50);

        setTimeout(() => {
            toast.classList.remove("toast-show");
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }


    // ==================================
    // 8. TOMBOL KEMBALI KE ATAS
    // ==================================

    const topButton = document.createElement("button");

    topButton.id = "topButton";
    topButton.innerHTML = "↑";
    topButton.title = "Kembali ke atas";

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        topButton.classList.toggle("visible", window.scrollY > 400);
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // ==================================
    // 9. ANIMASI SCROLL
    // ==================================

    const revealElements = document.querySelectorAll(
        "#kelas-olahraga .kolom, #kelas-olahraga img, .jadwal-card, .package-card, .footer-section"
    );

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-active");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        element.classList.add("reveal-item");
        revealObserver.observe(element);
    });


    // ==================================
    // 10. TOMBOL PILIH PAKET
    // ==================================

    document.querySelectorAll(".pilih-paket").forEach(button => {
        button.addEventListener("click", () => {
            const selected = button.dataset.package;
            openModal(selected);
        });
    });

});
