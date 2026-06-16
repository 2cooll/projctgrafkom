// Import fungsi dari file terpisah
import { drawCircle } from './lingkaran.js';
import { drawEllipse } from './elips.js';
import { drawParabola } from './parabola.js';
import { drawHyperbola } from './hiperbola.js';

const canvas = document.getElementById('canvasKurva');
const ctx = canvas.getContext('2d');

let scale = 1;
let offsetX = 0;
let offsetY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;

function mapX(x) { return (x * scale) + (canvas.width / 2) + offsetX; }
function mapY(y) { return (canvas.height / 2) - (y * scale) + offsetY; }

// Daftarkan fungsi ke objek window agar bisa dipanggil dari HTML (karena kita pakai ES6 module)
window.updateForm = function() {
    const tipe = document.getElementById('kurvaSelect').value;
    document.getElementById('groupR').classList.add('hidden');
    document.getElementById('groupA').classList.add('hidden');
    document.getElementById('groupB').classList.add('hidden');
    document.getElementById('labelX').innerText = "Titik Pusat X (xc):";
    document.getElementById('labelY').innerText = "Titik Pusat Y (yc):";

    if (tipe === 'lingkaran') {
        document.getElementById('groupR').classList.remove('hidden');
    } else if (tipe === 'elips' || tipe === 'hiperbola') {
        document.getElementById('groupA').classList.remove('hidden');
        document.getElementById('groupB').classList.remove('hidden');
        document.getElementById('labelA').innerText = "Semi-Sumbu a:";
    } else if (tipe === 'parabola') {
        document.getElementById('groupA').classList.remove('hidden');
        document.getElementById('labelX').innerText = "Titik Puncak X (xp):";
        document.getElementById('labelY').innerText = "Titik Puncak Y (yp):";
        document.getElementById('labelA').innerText = "Fokus a:";
    }
};

window.resetView = function() {
    scale = 1; offsetX = 0; offsetY = 0;
    window.renderSelectedCurve();
};

function drawAxes() {
    ctx.beginPath();
    ctx.strokeStyle = '#2a2a2a'; 
    ctx.lineWidth = 1;
    
    const logisKiri = (-canvas.width/2 - offsetX) / scale;
    const logisKanan = (canvas.width/2 - offsetX) / scale;
    const logisBawah = (-canvas.height/2 - offsetY) / scale;
    const logisAtas = (canvas.height/2 - offsetY) / scale;

    let sumbuY_CanvasX = mapX(0);
    let sumbuX_CanvasY = mapY(0);

    if(sumbuX_CanvasY >= 0 && sumbuX_CanvasY <= canvas.height) {
        ctx.moveTo(0, sumbuX_CanvasY); ctx.lineTo(canvas.width, sumbuX_CanvasY);
    }
    if(sumbuY_CanvasX >= 0 && sumbuY_CanvasX <= canvas.width) {
        ctx.moveTo(sumbuY_CanvasX, 0); ctx.lineTo(sumbuY_CanvasX, canvas.height);
    }
    ctx.stroke();

    ctx.fillStyle = '#888888';
    ctx.font = '10px sans-serif';
    
    let step = 50;
    if (scale > 2) step = 25;
    if (scale < 0.5) step = 100;
    if (scale < 0.2) step = 200;

    const startX = Math.floor(logisKiri / step) * step;
    const endX = Math.ceil(logisKanan / step) * step;
    const startY = Math.floor(logisBawah / step) * step;
    const endY = Math.ceil(logisAtas / step) * step;

    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let x = startX; x <= endX; x += step) {
        if (x === 0) continue;
        let canvasX = mapX(x);
        ctx.beginPath(); ctx.moveTo(canvasX, sumbuX_CanvasY - 4); ctx.lineTo(canvasX, sumbuX_CanvasY + 4); ctx.stroke();
        ctx.fillText(x, canvasX, sumbuX_CanvasY + 8);
    }

    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let y = startY; y <= endY; y += step) {
        if (y === 0) continue;
        let canvasY = mapY(y);
        ctx.beginPath(); ctx.moveTo(sumbuY_CanvasX - 4, canvasY); ctx.lineTo(sumbuY_CanvasX + 4, canvasY); ctx.stroke();
        ctx.fillText(y, sumbuY_CanvasX - 8, canvasY);
    }
    
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('0', sumbuY_CanvasX + 6, sumbuX_CanvasY + 6);
}

window.renderSelectedCurve = function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawAxes();

    const tipe = document.getElementById('kurvaSelect').value;
    const x = parseFloat(document.getElementById('inputX').value) || 0;
    const y = parseFloat(document.getElementById('inputY').value) || 0;
    
    if (tipe === 'lingkaran') {
        drawCircle(ctx, mapX, mapY, scale, x, y, parseFloat(document.getElementById('inputR').value) || 0);
    } else if (tipe === 'elips') {
        drawEllipse(ctx, mapX, mapY, scale, x, y, parseFloat(document.getElementById('inputA').value) || 0, parseFloat(document.getElementById('inputB').value) || 0);
    } else if (tipe === 'parabola') {
        drawParabola(ctx, mapX, mapY, scale, x, y, parseFloat(document.getElementById('inputA').value) || 0);
    } else if (tipe === 'hiperbola') {
        drawHyperbola(ctx, mapX, mapY, scale, x, y, parseFloat(document.getElementById('inputA').value) || 0, parseFloat(document.getElementById('inputB').value) || 0);
    }
};

// Event Listeners (Zoom & Panning)
canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomSensitivity = 0.1;
    if (e.deltaY < 0) scale *= (1 + zoomSensitivity);
    else scale /= (1 + zoomSensitivity);
    if (scale < 0.05) scale = 0.05;
    if (scale > 20) scale = 20;
    window.renderSelectedCurve();
});

canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStartX = e.clientX - offsetX;
    dragStartY = e.clientY - offsetY;
});

canvas.addEventListener('mousemove', (e) => {
    if (isDragging) {
        offsetX = e.clientX - dragStartX;
        offsetY = e.clientY - dragStartY;
        window.renderSelectedCurve();
    }
});

canvas.addEventListener('mouseup', () => isDragging = false);
canvas.addEventListener('mouseleave', () => isDragging = false);

// Inisialisasi awal
window.renderSelectedCurve();