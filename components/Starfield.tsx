import { useEffect, useRef } from "react";

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const stars: { x: number; y: number; z: number; r: number }[] = [];
    const shooting: { x: number; y: number; vx: number; vy: number; life: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 240; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * 0.8 + 0.2,
        r: Math.random() * 1.2 + 0.3,
      });
    }

    let t = 0;
    const draw = () => {
      ctx.fillStyle = "rgba(8,10,20,0.35)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Nebula
      const g1 = ctx.createRadialGradient(
        canvas.width * 0.2 + Math.sin(t / 400) * 60,
        canvas.height * 0.3,
        0,
        canvas.width * 0.2,
        canvas.height * 0.3,
        canvas.width * 0.5
      );
      g1.addColorStop(0, "rgba(60,90,200,0.10)");
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const g2 = ctx.createRadialGradient(
        canvas.width * 0.8,
        canvas.height * 0.7 + Math.cos(t / 500) * 40,
        0,
        canvas.width * 0.8,
        canvas.height * 0.7,
        canvas.width * 0.55
      );
      g2.addColorStop(0, "rgba(120,40,180,0.08)");
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Stars
      for (const s of stars) {
        s.x -= s.z * 0.15;
        if (s.x < 0) s.x = canvas.width;
        const tw = 0.5 + Math.sin(t * 0.05 + s.y) * 0.5;
        ctx.fillStyle = `rgba(180,220,255,${0.4 + tw * 0.6 * s.z})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * s.z * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shooting star
      if (Math.random() < 0.005) {
        shooting.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height * 0.5,
          vx: -(Math.random() * 8 + 4),
          vy: Math.random() * 3 + 1,
          life: 60,
        });
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const sh = shooting[i];
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.life--;
        const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 6, sh.y - sh.vy * 6);
        grad.addColorStop(0, "rgba(180,230,255,1)");
        grad.addColorStop(1, "rgba(180,230,255,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sh.x, sh.y);
        ctx.lineTo(sh.x - sh.vx * 6, sh.y - sh.vy * 6);
        ctx.stroke();
        if (sh.life <= 0) shooting.splice(i, 1);
      }

      t++;
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 h-full w-full"
      aria-hidden
    />
  );
}
