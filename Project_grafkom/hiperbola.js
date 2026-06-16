export function drawHyperbola(ctx, mapX, mapY, scale, xc, yc, a, b) {
    ctx.strokeStyle = '#ffff00'; 
    ctx.lineWidth = 2 / scale;
    
    // Cabang Kanan
    ctx.beginPath();
    for (let theta = -Math.PI/2 + 0.05; theta <= Math.PI/2 - 0.05; theta += 0.02) {
        let x = xc + a * (1 / Math.cos(theta)); 
        let y = yc + b * Math.tan(theta);
        if (theta === -Math.PI/2 + 0.05) ctx.moveTo(mapX(x), mapY(y)); 
        else ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.stroke();

    // Cabang Kiri
    ctx.beginPath();
    for (let theta = -Math.PI/2 + 0.05; theta <= Math.PI/2 - 0.05; theta += 0.02) {
        let x = xc - a * (1 / Math.cos(theta)); 
        let y = yc + b * Math.tan(theta);
        if (theta === -Math.PI/2 + 0.05) ctx.moveTo(mapX(x), mapY(y)); 
        else ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.stroke();

    ctx.fillStyle = '#ffff00'; 
    ctx.font = "14px monospace"; 
    ctx.textAlign = 'left'; 
    ctx.textBaseline = 'top';
    ctx.fillText(`Hiperbola: x = ${xc} + ${a}*sec(θ), y = ${yc} + ${b}*tan(θ)`, 20, 20);
}