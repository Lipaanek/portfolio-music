// Music library data - easily configurable
const musicLibrary = [
    {
        title: "Duel at Dawn",
        category: "cinematic",
        duration: "0:46",
        bpm: "103",
        description: "Powerful orchestral track perfect for action scenes.",
        embedSrc: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2193816167&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
        tags: ["orchestral", "action", "dramatic"]
    },
    {
        title: "Exploration Theme",
        category: "cinematic",
        duration: "0:32",
        bpm: "100",
        description: "Theme of dungeon exploration.",
        embedSrc: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2193820835&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
        tags: ["electronic", "ambient", "fast"]
    },
    {
        title: "Hellrazers",
        category: "electronic",
        duration: "2:46",
        bpm: "140",
        description: "Hell vs Heaven, battle inspired song.",
        embedSrc: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2193822667&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
        tags: ["fast", "synth", "agressive"]
    },
    {
        title: "Old Classic",
        category: "electronic",
        duration: "1:58",
        bpm: "100",
        description: "Energetic electronic track for urban night scenes.",
        embedSrc: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2193824187&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
        tags: ["electronic", "old-styled", "energetic"]
    },
    {
        title: "TD Universal - Lobby Theme",
        category: "ambient",
        duration: "1:39",
        bpm: "120",
        description: "Lobby theme for a game called 'TD Universal'.",
        embedSrc: "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2193825979&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=true",
        tags: ["ambient", "electronic", "chill", "pads"]
    }
    // Add more tracks as needed - replace embedSrc with actual SoundCloud embed URLs
];

// Function to create music library items
function createMusicLibraryItems(filter = 'all') {
    const container = document.getElementById('portfolio-container');
    container.innerHTML = ''; // Clear existing items

    const filteredItems = filter === 'all' ? musicLibrary : musicLibrary.filter(item => item.category === filter);

    filteredItems.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'portfolio-item';

        itemDiv.innerHTML = `
            <div class="track-info">
                <h3>${item.title}</h3>
                <div class="track-meta">
                    <span class="duration">${item.duration}</span>
                    <span class="bpm">${item.bpm} BPM</span>
                    <span class="category">${item.category}</span>
                </div>
                <p>${item.description}</p>
                <div class="tags">
                    ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="audio-embed">
                <iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay" src="${item.embedSrc}"></iframe>
            </div>
        `;

        container.appendChild(itemDiv);
    });
}

// Filter functionality
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filter = button.getAttribute('data-filter');
            createMusicLibraryItems(filter);
        });
    });
}

// Initialize the music library when the page loads
document.addEventListener('DOMContentLoaded', () => {
    createMusicLibraryItems();
    setupFilters();
});