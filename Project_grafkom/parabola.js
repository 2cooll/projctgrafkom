export function drawParabola(ctx, mapX, mapY, scale, xp, yp, a) {
    ctx.beginPath(); 
    ctx.strokeStyle = '#ff0055'; 
    ctx.lineWidth = 2 / scale;
    
    for (let t = -50; t <= 50; t += 0.1) {
        let x = xp + a * Math.pow(t, 2); 
        let y = yp + 2 * a * t;
        
        if (t === -50) ctx.moveTo(mapX(x), mapY(y)); 
        else ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.stroke();

    ctx.fillStyle = '#ff0055'; 
    ctx.font = "14px monospace"; 
    ctx.textAlign = 'left'; 
    ctx.textBaseline = 'top';
    ctx.fillText(`Parabola: x = ${xp} + ${a}*t², y = ${yp} + 2*(${a})*t`, 20, 20);
}