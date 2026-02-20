const baseCtx = document.getElementById('baseLayer').getContext('2d');
const prevCtx = document.getElementById('previewLayer').getContext('2d');
const previewCanvas = document.getElementById('previewLayer');

let drawing = false;
let startX, startY;

// Setup Drawing Properties
function getSettings() {
    return {
        color: document.getElementById('colorPicker').value,
        size: document.getElementById('brushSize').value,
        shape: document.getElementById('shapeSelect').value
    };
}

// Event Listeners
previewCanvas.addEventListener('mousedown', startDraw);
previewCanvas.addEventListener('mousemove', draw);
previewCanvas.addEventListener('mouseup', stopDraw);
document.getElementById('clearBtn').addEventListener('click', () => {
    baseCtx.clearRect(0, 0, 800, 500);
});

function startDraw(e) {
    drawing = true;
    startX = e.offsetX;
    startY = e.offsetY;
    
    if (getSettings().shape === 'freehand') {
        baseCtx.beginPath();
        baseCtx.moveTo(startX, startY);
    }
}

function draw(e) {
    if (!drawing) return;
    const s = getSettings();
    const curX = e.offsetX;
    const curY = e.offsetY;

    // Clear preview layer for shapes
    prevCtx.clearRect(0, 0, 800, 500);
    prevCtx.strokeStyle = s.color;
    prevCtx.lineWidth = s.size;

    if (s.shape === 'freehand') {
        baseCtx.strokeStyle = s.color;
        baseCtx.lineWidth = s.size;
        baseCtx.lineTo(curX, curY);
        baseCtx.stroke();
    } else if (s.shape === 'rectangle') {
        prevCtx.strokeRect(startX, startY, curX - startX, curY - startY);
    } else if (s.shape === 'circle') {
        let radius = Math.sqrt(Math.pow(curX - startX, 2) + Math.pow(curY - startY, 2));
        prevCtx.beginPath();
        prevCtx.arc(startX, startY, radius, 0, 2 * Math.PI);
        prevCtx.stroke();
    } else if (s.shape === 'line') {
        prevCtx.beginPath();
        prevCtx.moveTo(startX, startY);
        prevCtx.lineTo(curX, curY);
        prevCtx.stroke();
    }
}

function stopDraw(e) {
    if (!drawing) return;
    drawing = false;
    
    const s = getSettings();
    const curX = e.offsetX;
    const curY = e.offsetY;

    // Transfer shape from preview to base layer
    if (s.shape !== 'freehand') {
        baseCtx.strokeStyle = s.color;
        baseCtx.lineWidth = s.size;
        
        if (s.shape === 'rectangle') {
            baseCtx.strokeRect(startX, startY, curX - startX, curY - startY);
        } else if (s.shape === 'circle') {
            let radius = Math.sqrt(Math.pow(curX - startX, 2) + Math.pow(curY - startY, 2));
            baseCtx.beginPath();
            baseCtx.arc(startX, startY, radius, 0, 2 * Math.PI);
            baseCtx.stroke();
        } else if (s.shape === 'line') {
            baseCtx.beginPath();
            baseCtx.moveTo(startX, startY);
            baseCtx.lineTo(curX, curY);
            baseCtx.stroke();
        }
    }
    prevCtx.clearRect(0, 0, 800, 500); // Final clear of preview
}