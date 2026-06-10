/**
 * ENGINEERING PLATFORM CENTRAL INTERACTION CONTROLLER
 */

document.addEventListener("DOMContentLoaded", function () {
    
    // --- 1. MOBILE SIDEBAR MENU SYSTEM ---
    const openBtn = document.getElementById("menu-open-btn");
    const closeBtn = document.getElementById("menu-close-btn");
    const drawer = document.getElementById("menu-drawer");
    const backdrop = document.getElementById("menu-drawer-backdrop");

    if (openBtn && drawer && backdrop) {
        openBtn.addEventListener("click", () => {
            backdrop.classList.add("show");
            drawer.classList.add("open");
        });

        const closeDrawer = () => {
            backdrop.classList.remove("show");
            drawer.classList.remove("open");
        };

        if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
        backdrop.addEventListener("click", closeDrawer);
    }

    // --- 2. POPULATE GRADUATION TIMELINE (2000-2025) ---
    const yearComboBox = document.getElementById("grad-year");
    if (yearComboBox) {
        for (let year = 2025; year >= 2000; year--) {
            const el = document.createElement("option");
            el.value = year;
            el.textContent = year;
            yearComboBox.appendChild(el);
        }
    }
});

// --- 3. DYNAMIC UPLOAD NOTIFIER ---
function updateFileStatus(inputField, isMultiple = false) {
    const zoneLabel = inputField.closest('.upload-zone');
    const textLabel = zoneLabel.querySelector('.file-label');
    
    if (inputField.files && inputField.files.length > 0) {
        // Change file layout container to match a verified success state
        zoneLabel.style.borderColor = "#10b981";
        zoneLabel.style.backgroundColor = "rgba(16, 185, 129, 0.04)";
        
        if (isMultiple) {
            textLabel.innerHTML = `<span style="color: #10b981; font-weight: 600;">✓ Ready (${inputField.files.length} Files Attached)</span>`;
        } else {
            const name = inputField.files[0].name;
            const optimizedName = name.length > 22 ? name.substring(0, 20) + "..." : name;
            textLabel.innerHTML = `<span style="color: #10b981; font-weight: 600;">✓ ${optimizedName} Attached</span>`;
        }
    }
}