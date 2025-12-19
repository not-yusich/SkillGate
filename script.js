function selectPath(role) {
    const gate = document.getElementById('entry-gate');
    
    if (role === 'client') {
        // Create the transition element dynamically
        const transition = document.createElement('div');
        transition.className = 'client-transition-overlay';
        transition.innerHTML = `
            <div class="transition-content">
                <div class="spinner"></div>
                <p>Configuring Client Workspace...</p>
            </div>
        `;
        document.body.appendChild(transition);

        // Start the animation
        setTimeout(() => {
            transition.classList.add('active');
        }, 10);

        // Redirect after the animation peak
        setTimeout(() => {
            window.location.href = 'client.html';
        }, 1500);

    } else {
        // Standard redirect for freelancer or others
        if (gate) gate.classList.add('hidden');
        setTimeout(() => {
            window.location.href = 'freelancer.html';
        }, 600);
    }
}