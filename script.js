/*--------------------
Custom Cursor Setup
--------------------*/
const $cursors = document.querySelectorAll('.cursor');
let isTouchDevice = false;

// Disable custom cursor on touch devices to prevent mobile lag
window.addEventListener('touchstart', () => {
    isTouchDevice = true;
    $cursors.forEach(cursor => cursor.style.display = 'none');
});

const handleMouseMove = (e) => {
    if (isTouchDevice) return;
    $cursors.forEach(($cursor) => {
        $cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
};

document.addEventListener('mousemove', handleMouseMove);

/*--------------------
Carousel Adjustments
--------------------*/
// Native CSS scroll-snap handles the layout & physics now. 
// No complex math needed! The browser's native touch scrolling takes over.