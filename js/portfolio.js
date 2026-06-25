const categoryEmojis = {
    "short-form": "📱",
    "long-form": "🎬",
    "gaming": "🎮",
    "football": "⚽",
    "ecommerce": "🛍️",
    "documentary": "🎥",
    "color-grading": "🎨",
    "anime": "✨",
    "ads": "📢"
};

const categoryLabels = {
    "short-form": "Short Form",
    "long-form": "Long Form",
    "gaming": "Gaming Videos",
    "football": "Football Edits",
    "ecommerce": "eCommerce Ads",
    "documentary": "Documentary Style",
    "color-grading": "Color Grading",
    "anime": "Anime Videos",
    "ads": "Ads"
};

const videos = [
    { id: 1, title: "TikTok Viral Dance", category: "short-form", description: "Trending dance edit with seamless transitions and beat-sync cuts.", videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw", thumb: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
    { id: 2, title: "Instagram Reels — Fashion", category: "short-form", description: "High-energy fashion showcase with dynamic zoom and color pops.", videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0", thumb: "https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg" },
    { id: 3, title: "Short Form Comedy", category: "short-form", description: "Punchy comedy compilation optimized for vertical feeds.", videoUrl: "https://www.youtube.com/embed/tYzMGcUty6s", thumb: "https://img.youtube.com/vi/tYzMGcUty6s/mqdefault.jpg" },
    { id: 4, title: "Travel Vlog — Long Form", category: "long-form", description: "Cinematic travel vlog with narrative pacing and sound design.", videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ", thumb: "https://img.youtube.com/vi/aqz-KE-bpKQ/mqdefault.jpg" },
    { id: 5, title: "Music Video Production", category: "long-form", description: "Full-length music video with multi-camera edits and VFX.", videoUrl: "https://www.youtube.com/embed/kJQP7kiw9Fk", thumb: "https://img.youtube.com/vi/kJQP7kiw9Fk/mqdefault.jpg" },
    { id: 6, title: "Podcast Episode Edit", category: "long-form", description: "Professional podcast video with lower-thirds and chapter markers.", videoUrl: "https://www.youtube.com/embed/XqZsoesa55w", thumb: "https://img.youtube.com/vi/XqZsoesa55w/mqdefault.jpg" },
    { id: 7, title: "Gaming Highlight Reel", category: "gaming", description: "Epic gameplay moments with slow-mo and sound FX layering.", videoUrl: "https://www.youtube.com/embed/LS3lqDjwW4c", thumb: "https://img.youtube.com/vi/LS3lqDjwW4c/mqdefault.jpg" },
    { id: 8, title: "Esports Tournament Edit", category: "gaming", description: "Competitive match highlights with team branding overlays.", videoUrl: "https://www.youtube.com/embed/YQHsXMglC9A", thumb: "https://img.youtube.com/vi/YQHsXMglC9A/mqdefault.jpg" },
    { id: 9, title: "Gaming Tutorial Series", category: "gaming", description: "Educational gaming content with clean screen annotations.", videoUrl: "https://www.youtube.com/embed/V-_O7gl7QGM", thumb: "https://img.youtube.com/vi/V-_O7gl7QGM/mqdefault.jpg" },
    { id: 10, title: "Football Goal Compilation", category: "football", description: "Season's best goals with dynamic replays and crowd audio.", videoUrl: "https://www.youtube.com/embed/5gg3fL4p0qE", thumb: "https://img.youtube.com/vi/5gg3fL4p0qE/mqdefault.jpg" },
    { id: 11, title: "Player Profile Highlights", category: "football", description: "Star player career montage with stats and motion graphics.", videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0", thumb: "https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg" },
    { id: 12, title: "Match Analysis Video", category: "football", description: "Tactical breakdown with telestration and slow-motion.", videoUrl: "https://www.youtube.com/embed/tYzMGcUty6s", thumb: "https://img.youtube.com/vi/tYzMGcUty6s/mqdefault.jpg" },
    { id: 13, title: "Smartphone Product Demo", category: "ecommerce", description: "Premium product showcase with macro shots and lifestyle B-roll.", videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw", thumb: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
    { id: 14, title: "Fashion Collection Ad", category: "ecommerce", description: "Seasonal collection promo with bold typography and transitions.", videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ", thumb: "https://img.youtube.com/vi/aqz-KE-bpKQ/mqdefault.jpg" },
    { id: 15, title: "Lifestyle Product Edit", category: "ecommerce", description: "Aspirational lifestyle ad for D2C brand launch.", videoUrl: "https://www.youtube.com/embed/kJQP7kiw9Fk", thumb: "https://img.youtube.com/vi/kJQP7kiw9Fk/mqdefault.jpg" },
    { id: 16, title: "Nature Documentary", category: "documentary", description: "Stunning wildlife cinematography with ambient soundscapes.", videoUrl: "https://www.youtube.com/embed/XqZsoesa55w", thumb: "https://img.youtube.com/vi/XqZsoesa55w/mqdefault.jpg" },
    { id: 17, title: "Social Impact Story", category: "documentary", description: "Emotional documentary storytelling with interview segments.", videoUrl: "https://www.youtube.com/embed/LS3lqDjwW4c", thumb: "https://img.youtube.com/vi/LS3lqDjwW4c/mqdefault.jpg" },
    { id: 18, title: "Travel Documentary", category: "documentary", description: "Adventure journey with drone footage and voice-over.", videoUrl: "https://www.youtube.com/embed/YQHsXMglC9A", thumb: "https://img.youtube.com/vi/YQHsXMglC9A/mqdefault.jpg" },
    { id: 19, title: "Cinematic Color Grade", category: "color-grading", description: "Hollywood-style teal-and-orange color correction showcase.", videoUrl: "https://www.youtube.com/embed/V-_O7gl7QGM", thumb: "https://img.youtube.com/vi/V-_O7gl7QGM/mqdefault.jpg" },
    { id: 20, title: "Vintage Film Look", category: "color-grading", description: "Retro 35mm aesthetic with grain and faded highlights.", videoUrl: "https://www.youtube.com/embed/5gg3fL4p0qE", thumb: "https://img.youtube.com/vi/5gg3fL4p0qE/mqdefault.jpg" },
    { id: 21, title: "Modern Minimalist Grade", category: "color-grading", description: "Clean contemporary palette for brand consistency.", videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0", thumb: "https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg" },
    { id: 22, title: "Anime Opening Edit", category: "anime", description: "Custom anime opening with kinetic typography and effects.", videoUrl: "https://www.youtube.com/embed/tYzMGcUty6s", thumb: "https://img.youtube.com/vi/tYzMGcUty6s/mqdefault.jpg" },
    { id: 23, title: "Anime AMV — Action", category: "anime", description: "High-octane anime music video with beat-matched cuts.", videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw", thumb: "https://img.youtube.com/vi/jNQXAC9IVRw/mqdefault.jpg" },
    { id: 24, title: "Anime Tribute Edit", category: "anime", description: "Emotional fan tribute with cinematic pacing.", videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ", thumb: "https://img.youtube.com/vi/aqz-KE-bpKQ/mqdefault.jpg" },
    { id: 25, title: "Brand Commercial", category: "ads", description: "Professional 30-second brand spot for TV and digital.", videoUrl: "https://www.youtube.com/embed/kJQP7kiw9Fk", thumb: "https://img.youtube.com/vi/kJQP7kiw9Fk/mqdefault.jpg" },
    { id: 26, title: "Instagram Story Ad", category: "ads", description: "Vertical format ad optimized for social media feeds.", videoUrl: "https://www.youtube.com/embed/XqZsoesa55w", thumb: "https://img.youtube.com/vi/XqZsoesa55w/mqdefault.jpg" },
    { id: 27, title: "YouTube Pre-Roll Ad", category: "ads", description: "Skippable pre-roll ad with strong hook in first 5 seconds.", videoUrl: "https://www.youtube.com/embed/LS3lqDjwW4c", thumb: "https://img.youtube.com/vi/LS3lqDjwW4c/mqdefault.jpg" }
];

let currentVideo = null;

document.addEventListener("DOMContentLoaded", () => {
    const videoGrid = document.getElementById("videoGrid");
    if (!videoGrid) return;

    renderVideos(videos);
    setupFilters();
    setupModal();
});

function renderVideos(list) {
    const videoGrid = document.getElementById("videoGrid");
    videoGrid.innerHTML = "";

    list.forEach((video, index) => {
        const card = document.createElement("article");
        card.className = "video-card";
        card.dataset.category = video.category;
        card.style.transitionDelay = `${index * 0.05}s`;

        const emoji = categoryEmojis[video.category] || "🎬";
        const label = categoryLabels[video.category] || video.category;

        card.innerHTML = `
            <div class="video-thumbnail">
                <img src="${video.thumb}" alt="${video.title}" loading="lazy" width="320" height="180">
                <div class="play-overlay"><span>▶</span></div>
            </div>
            <div class="video-info">
                <span class="video-category">${emoji} ${label}</span>
                <h3>${video.title}</h3>
                <p>${video.description}</p>
            </div>
        `;

        card.addEventListener("click", () => openModal(video));
        videoGrid.appendChild(card);

        requestAnimationFrame(() => {
            setTimeout(() => card.classList.add("visible"), index * 60);
        });
    });
}

function setupFilters() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.dataset.filter;
            document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            document.querySelectorAll(".video-card").forEach((card, index) => {
                const match = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("hidden", !match);
                if (match) {
                    card.classList.remove("visible");
                    setTimeout(() => card.classList.add("visible"), index * 40);
                }
            });
        });
    });
}

function setupModal() {
    const modal = document.getElementById("videoModal");
    const closeBtn = document.querySelector(".modal-close");

    if (!modal) return;

    closeBtn?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
}

function openModal(video) {
    currentVideo = video;
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("modalIframe");
    const title = document.getElementById("modalTitle");
    const desc = document.getElementById("modalDescription");
    const category = document.getElementById("modalCategory");

    if (iframe) iframe.src = video.videoUrl + "?autoplay=1";
    if (title) title.textContent = video.title;
    if (desc) desc.textContent = video.description;
    if (category) category.textContent = categoryLabels[video.category] || video.category;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("modalIframe");

    modal.classList.remove("active");
    if (iframe) iframe.src = "";
    document.body.style.overflow = "";
    currentVideo = null;
}

window.EditkaroPortfolio = { videos, renderVideos };
