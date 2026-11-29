
document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const toggle = document.getElementById("menuToggle");

    function closeMenu() {

        sidebar.classList.remove("open");
        overlay.classList.remove("show");

        toggle.setAttribute("aria-expanded", "false");

    }

    // BUKA DAN TUTUP SIDEBAR MOBILE
    toggle.addEventListener("click", () => {

        const isOpen = sidebar.classList.toggle("open");

        overlay.classList.toggle("show", isOpen);

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    // KLIK AREA DI LUAR SIDEBAR
    overlay.addEventListener("click", closeMenu);

    // NAVIGASI SEMUA TOMBOL
    document.addEventListener("click", (event) => {

        const button = event.target.closest("[data-page]");

        if (!button) return;

        event.preventDefault();

        const page = button.dataset.page;

        if (window.renderPage) {

            window.renderPage(page);

        }

        closeMenu();

    });

});
