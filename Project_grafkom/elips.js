export function drawEllipse(ctx, mapX, mapY, scale, xc, yc, a, b) {
    ctx.beginPath(); 
    ctx.strokeStyle = '#00ffff'; 
    ctx.lineWidth = 2 / scale;
    
    for (let theta = 0; theta <= 2 * Math.PI; theta += 0.05) {
        let x = xc + a * Math.cos(theta); 
        let y = yc + b * Math.sin(theta);
        
        if (theta === 0) ctx.moveTo(mapX(x), mapY(y)); 
        else ctx.lineTo(mapX(x), mapY(y));
    }
    ctx.stroke();

    ctx.fillStyle = '#00ffff'; 
    ctx.font = "14px monospace"; 
    ctx.textAlign = 'left'; 
    ctx.textBaseline = 'top';
    ctx.fillText(`Elips: x = ${xc} + ${a}*cos(θ), y = ${yc} + ${b}*sin(θ)`, 20, 20);
}