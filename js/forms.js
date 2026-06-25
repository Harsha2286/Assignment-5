const EditkaroForms = (() => {
    function isConfigured(url) {
        return url && !url.includes("YOUR_GOOGLE_APPS_SCRIPT");
    }

    function saveLocally(type, data) {
        const key = `editkaro_${type}`;
        const stored = JSON.parse(localStorage.getItem(key) || "[]");
        stored.push({ ...data, timestamp: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(stored));
    }

    async function submitForm(url, payload) {
        if (!isConfigured(url)) {
            saveLocally(payload.type, payload);
            return { success: true, local: true };
        }

        try {
            const response = await fetch(url, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });
            return { success: true, local: false };
        } catch (error) {
            if (EDITKARO_CONFIG.fallbackStorage) {
                saveLocally(payload.type, payload);
                return { success: true, local: true };
            }
            throw error;
        }
    }

    function showMessage(element, message, type) {
        element.textContent = message;
        element.className = `form-message ${type}`;
    }

    function initNewsletterForm() {
        const form = document.getElementById("newsletterForm");
        const messageEl = document.getElementById("newsletterMessage");
        if (!form) return;

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector("button");
            const email = emailInput.value.trim();

            if (!email) return;

            submitBtn.disabled = true;
            submitBtn.textContent = "Subscribing...";

            try {
                const result = await submitForm(EDITKARO_CONFIG.newsletterFormUrl, {
                    type: "newsletter",
                    email
                });

                const msg = result.local
                    ? "Subscribed! (Saved locally — connect Google Sheets for cloud storage)"
                    : "You're subscribed! Welcome to the Editkaro family.";
                showMessage(messageEl, msg, "success");
                form.reset();
            } catch {
                showMessage(messageEl, "Something went wrong. Please try again.", "error");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = "Subscribe";
            }
        });
    }

    function initContactForm() {
        const form = document.getElementById("contactForm");
        const messageEl = document.getElementById("contactMessage");
        if (!form) return;

        form.addEventListener("submit", async (e) => {
            e.preventDefault();
            const submitBtn = form.querySelector(".submit-btn");
            const formData = {
                type: "contact",
                name: form.name.value.trim(),
                email: form.email.value.trim(),
                phone: form.phone.value.trim(),
                message: form.message.value.trim()
            };

            if (!formData.name || !formData.email || !formData.message) return;

            submitBtn.disabled = true;
            submitBtn.textContent = "Sending...";

            try {
                const result = await submitForm(EDITKARO_CONFIG.contactFormUrl, formData);

                const msg = result.local
                    ? "Message received! (Saved locally — connect Google Sheets for cloud storage)"
                    : "Thank you! We'll get back to you within 24 hours.";
                showMessage(messageEl, msg, "success");
                form.reset();
            } catch {
                showMessage(messageEl, "Failed to send. Please try again or email us directly.", "error");
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = "Send Message";
            }
        });
    }

    function exportStoredData() {
        const newsletter = JSON.parse(localStorage.getItem("editkaro_newsletter") || "[]");
        const contact = JSON.parse(localStorage.getItem("editkaro_contact") || "[]");
        console.table({ newsletter, contact });
        return { newsletter, contact };
    }

    document.addEventListener("DOMContentLoaded", () => {
        initNewsletterForm();
        initContactForm();
    });

    return { exportStoredData };
})();

window.EditkaroForms = EditkaroForms;
