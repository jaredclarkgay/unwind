// ===================
// STATE
// ===================

let trackStates = { visual: null, audio1: null, audio2: null };
let blobUrls = { visual: null, audio1: null, audio2: null };

// ===================
// DRAG & DROP
// ===================

function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e, type) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) loadLocalFile(file, type);
}

function handleVideoDrop(e) {
    e.preventDefault();
    document.getElementById('videoScreen').classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) loadLocalFile(file, 'visual');
}

function handleFileSelect(e, type) {
    const file = e.target.files[0];
    if (file) loadLocalFile(file, type);
}

function handleTrackClick(type) {
    document.getElementById(type + 'FileInput').click();
}

// ===================
// LOCAL FILE LOADING
// ===================

function loadLocalFile(file, type) {
    console.log('Loading file:', file.name, 'for track:', type);
    
    // Cleanup old blob
    if (blobUrls[type]) {
        URL.revokeObjectURL(blobUrls[type]);
    }
    
    const blobUrl = URL.createObjectURL(file);
    blobUrls[type] = blobUrl;
    
    const fileName = file.name.length > 18 ? file.name.substring(0, 18) + '...' : file.name;
    trackStates[type] = { name: fileName, url: blobUrl };
    
    if (type === 'visual') {
        const screen = document.getElementById('videoScreen');
        screen.innerHTML = `
            <video id="mainVideo" autoplay loop muted playsinline>
                <source src="${blobUrl}" type="${file.type || 'video/mp4'}">
            </video>
        `;
        const video = document.getElementById('mainVideo');
        video.style.cssText = 'width:100%;height:100%;object-fit:cover;';
        video.play().catch(e => console.log('Video play error:', e));
        document.getElementById('visualTrackName').textContent = fileName;
        
    } else if (type === 'audio1') {
        const audio = document.getElementById('audio1');
        audio.src = blobUrl;
        audio.play().catch(e => console.log('Audio1 play error:', e));
        document.getElementById('audio1TrackName').textContent = fileName;
        
    } else if (type === 'audio2') {
        const audio = document.getElementById('audio2');
        audio.src = blobUrl;
        audio.play().catch(e => console.log('Audio2 play error:', e));
        document.getElementById('audio2TrackName').textContent = fileName;
    }
    
    updateTrackStates();
}

function updateTrackStates() {
    document.querySelectorAll('.track').forEach(track => {
        const type = track.dataset.type;
        track.classList.toggle('active', trackStates[type] !== null);
    });
}

// ===================
// PLAYBACK CONTROLS
// ===================

function togglePlay() {
    const btn = document.getElementById('playPauseBtn');
    const isPlaying = btn.classList.toggle('active');
    btn.textContent = isPlaying ? '⏸' : '▶';
    
    const video = document.getElementById('mainVideo');
    const audio1 = document.getElementById('audio1');
    const audio2 = document.getElementById('audio2');
    
    if (isPlaying) {
        if (video) video.play();
        if (audio1.src) audio1.play();
        if (audio2.src) audio2.play();
    } else {
        if (video) video.pause();
        audio1.pause();
        audio2.pause();
    }
}

function toggleMute() {
    const btn = document.getElementById('muteBtn');
    const isMuted = btn.classList.toggle('active');
    btn.textContent = isMuted ? '🔇' : '🔊';
    
    document.getElementById('audio1').muted = isMuted;
    document.getElementById('audio2').muted = isMuted;
}

// ===================
// LETTERS - cycle through 3 colors
// ===================

document.querySelectorAll('.letter').forEach(letter => {
    letter.addEventListener('click', function() {
        if (this.classList.contains('accent-warm')) {
            // Warm -> Default
            this.classList.remove('accent-warm');
        } else if (this.classList.contains('accent')) {
            // Teal -> Warm
            this.classList.remove('accent');
            this.classList.add('accent-warm');
        } else {
            // Default -> Teal
            this.classList.add('accent');
        }
    });
});

// ===================
// NAVIGATION
// ===================

function navigate(direction) {
    document.body.style.transition = 'transform 0.3s ease';
    const transforms = {
        left: 'translateX(20px)',
        right: 'translateX(-20px)',
        up: 'translateY(20px)',
        down: 'translateY(-20px)'
    };
    document.body.style.transform = transforms[direction];
    setTimeout(() => { document.body.style.transform = 'none'; }, 300);
}

document.addEventListener('keydown', (e) => {
    const dirs = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down' };
    if (dirs[e.key]) { 
        e.preventDefault(); 
        navigate(dirs[e.key]); 
    }
});

// ===================
// CLEANUP
// ===================

window.addEventListener('beforeunload', () => {
    Object.values(blobUrls).forEach(url => { 
        if (url) URL.revokeObjectURL(url); 
    });
});
