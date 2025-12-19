function toggleDrawer() {
    const drawer = document.getElementById('listing-drawer');
    const overlay = document.getElementById('drawer-overlay');
    
    drawer.classList.toggle('active');
    overlay.classList.toggle('active');
}
