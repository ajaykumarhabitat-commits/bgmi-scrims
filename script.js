const ADMIN_WHATSAPP = "919315869293";
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzE_ybd7086kxyN173_lDnoRAl0MAR41FtDroAaSyh8Ka9YT-E6yKSBQUD5WIbhZ2UZVg/exec";

// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Auto-select scrim when user clicks Register Now on any card
function selectScrim(scrimName) {
    const selectEl = document.getElementById("scrimSelect");
    if (selectEl) {
        selectEl.value = scrimName;
    }
}

// Handle registration form submission -> Save to Google Sheet + Open WhatsApp
const scrimForm = document.getElementById("scrimForm");
if (scrimForm) {
    scrimForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const scrim = document.getElementById("scrimSelect").value;
        const teamName = document.getElementById("teamName").value.trim();
        const teamTag = document.getElementById("teamTag").value.trim().toUpperCase();
        const whatsapp = document.getElementById("whatsappNumber").value.trim();
        const socialId = document.getElementById("socialId").value.trim() || "N/A";

        const igns = Array.from(document.querySelectorAll(".player-ign")).map(el => el.value.trim());
        const ids = Array.from(document.querySelectorAll(".player-id")).map(el => el.value.trim());

        // 1. Send data to Google Sheet
        if (GOOGLE_SHEET_URL && GOOGLE_SHEET_URL.startsWith("https://")) {
            const formData = new URLSearchParams();
            formData.append("scrim", scrim);
            formData.append("teamName", teamName);
            formData.append("teamTag", teamTag);
            formData.append("whatsapp", whatsapp);
            formData.append("socialId", socialId);
            formData.append("p1_ign", igns[0] || "");
            formData.append("p1_id", ids[0] || "");
            formData.append("p2_ign", igns[1] || "");
            formData.append("p2_id", ids[1] || "");
            formData.append("p3_ign", igns[2] || "");
            formData.append("p3_id", ids[2] || "");
            formData.append("p4_ign", igns[3] || "");
            formData.append("p4_id", ids[3] || "");

            fetch(GOOGLE_SHEET_URL, {
                method: "POST",
                mode: "no-cors",
                body: formData
            }).catch(err => console.error("Sheet Error:", err));
        }

        // 2. Open WhatsApp with formatted squad details
        let playersText = "";
        for (let i = 0; i < igns.length; i++) {
            playersText += `P${i + 1}: ${igns[i]} (ID: ${ids[i]})\n`;
        }

        const message =
            `*NEW SCRIM REGISTRATION*\n` +
            `Scrim: ${scrim}\n` +
            `Team: [${teamTag}] ${teamName}\n` +
            `Captain WhatsApp: ${whatsapp}\n` +
            `Social ID: ${socialId}\n\n` +
            `*Squad Details:*\n${playersText}`;

        const whatsappUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, "_blank");

        const alertBox = document.getElementById("successAlert");
        alertBox.textContent = "Registration saved to Sheet & WhatsApp opened!";
        alertBox.classList.remove("d-none");
        alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
    });
}

