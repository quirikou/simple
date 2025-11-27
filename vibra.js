// HTML: Add this to your HTML file
// <div id="vibrateBox" style="width:100px;height:100px;background:#3498db;position:relative;"></div>
// <button onclick="vibrateDiv('vibrateBox')">Vibrate</button>

function vibrateDiv(divId) {
    const box = document.getElementById(divId);
    if (!box) return;

    let pos = 0;
    let direction = 1;
    let shakes = 0;
    const maxShakes = 15;
    const distance = 10; // pixels
    const speed = 20; // ms

    const originalStyle = box.style.transform;

    const interval = setInterval(() => {
        box.style.transform = `translateX(${direction * distance}px)`;
        direction *= -1;
        shakes++;
        if (shakes >= maxShakes) {
            clearInterval(interval);
            box.style.transform = originalStyle;
        }
    }, speed);
}