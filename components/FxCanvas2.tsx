"use client";
import React, { useEffect, useRef } from "react";

interface Particle {
  radius: number;
  x: number;
  y: number;
  speed: number;
  rotation: number;
  size: number;
  opacity: number;
  reset: () => void;
  update: () => void;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

const Particles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    class CircleParticle implements Particle {
      radius: number;
      x: number;
      y: number;
      speed: number;
      rotation: number;
      size: number;
      opacity: number;

      constructor() {
        this.radius = 0;
        this.x = 0;
        this.y = 0;
        this.speed = 0;
        this.rotation = 0;
        this.size = 0;
        this.opacity = 1;
        this.reset();
      }

      reset() {
        if (!canvas) return;
        this.radius = Math.floor(Math.random() * 5);
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random();
        this.speed = 0.5 + Math.random() * 2;
        this.rotation = Math.random() * Math.PI * 2;
        this.size = 25;
        this.opacity = 1;
      }

      update() {
        if (!canvas) return;
        this.y -= this.speed;
        const Fadewhen = canvas.height * 0.25;
        if (this.y < Fadewhen) {
          this.opacity = 0;
        } else if (this.y < canvas.height * 0.75) {
          this.opacity =
            (this.y - Fadewhen) / (canvas.height * 0.75 - Fadewhen);
        }
        if (this.y < -this.size || this.opacity <= 0) {
          this.reset();
        }
      }

      draw(ctx: CanvasRenderingContext2D) {
        if (this.opacity <= 0) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(97, 132, 140, ${this.opacity})`;
        ctx.fill();

        ctx.restore();
      }
    }

    // Set initial canvas size
    let particleCount = 0;
    const density = 0.05;

    const resizeCanvas = () => {
      if (!canvas) return;

      const { innerWidth, innerHeight } = window;
      canvas.width = innerWidth;
      canvas.height = innerHeight;
      particleCount = Math.floor(innerWidth * density);

      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        const particle = new CircleParticle();
        particle.y = Math.random() * canvas.height;
        particlesRef.current.push(particle);
      }
    };

    resizeCanvas();

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Create particles

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesRef.current.length; i++) {
        const particle = particlesRef.current[i];
        particle.update();
        particle.draw(ctx);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      resizeCanvas();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          backgroundColor: "transparent",
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
};

export default Particles;
