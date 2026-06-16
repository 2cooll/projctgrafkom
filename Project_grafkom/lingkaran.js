export function drawCircle(ctx, mapX, mapY, scale, xc, yc, r) {
    ctx.beginPath(); 
    ctx.strokeStyle = '#00ffff'; 
    ctx.lineWidth = 2 / scale; 
    
    for (let theta = 0; theta <= 2 * Math.PI; theta += 0.05) {
        let x = xc + r * Math.cos(theta); 
        let y = yc + r * Math.sin(theta);
        
        if (theta === 0) ctx.moveTo(mapX(x), mapY(y)); 
        else ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.stroke();

    // Cetak Rumus
    ctx.fillStyle = '#00ffff'; 
    ctx.font = "14px monospace"; 
    ctx.textAlign = 'left'; 
    ctx.textBaseline = 'top';
    ctx.fillText(`Lingkaran: x = ${xc} + ${r}*cos(θ), y = ${yc} + ${r}*sin(θ)`, 20, 20);
}