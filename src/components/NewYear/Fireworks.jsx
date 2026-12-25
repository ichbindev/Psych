import React, { useEffect, useRef } from 'react';
import './NewYear.css';

const COLORS = ['#ffd76a', '#ff6fae', '#6fd3ff', '#b79bff', '#8dffb0', '#fff3c9'];
const SPARKS = 110;
const GRAVITY = 70;

const random = (min, max) => min + Math.random() * (max - min);

function explode(x, y) {
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];
  const power = random(220, 400);
  return Array.from({ length: SPARKS }, (_, i) => {
    const angle = (i / SPARKS) * Math.PI * 2;
    // the square root spreads the sparks evenly over the disc
    const speed = power * Math.sqrt(random(0.15, 1));
    return {
      x, y, color,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      age: 0,
      life: random(1.4, 2.4)
    };
  });
}

function moveSpark(spark, seconds) {
  const drag = Math.exp(-1.3 * seconds);
  spark.vx *= drag;
  spark.vy = spark.vy * drag + GRAVITY * seconds;
  spark.x += spark.vx * seconds;
  spark.y += spark.vy * seconds;
  spark.age += seconds;
}

function drawStreak(context, { x, y, vx, vy, color }, opacity) {
  context.globalAlpha = opacity;
  context.strokeStyle = color;
  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x - vx * 0.09, y - vy * 0.09);
  context.stroke();
}

function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width, height, frame, last;
    let rockets = [];
    let sparks = [];
    let untilLaunch = 0;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      rockets.forEach(rocket => drawStreak(context, rocket, 0.8));
      sparks.forEach(spark => drawStreak(context, spark, 1 - (spark.age / spark.life) ** 3));
    };

    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.scale(scale, scale);
      context.lineWidth = 2.6;
      context.lineCap = 'round';
      if (still) {
        // one motionless sky for people who asked for less movement
        sparks = [[0.12, 0.2], [0.85, 0.15], [0.5, 0.45], [0.9, 0.7], [0.1, 0.75]]
          .flatMap(([x, y]) => explode(x * width, y * height));
        sparks.forEach(spark => {
          for (let i = 0; i < 30; i++) moveSpark(spark, 1 / 60);
        });
        draw();
      }
    };

    const launch = () => {
      const target = random(0.08, 0.6) * height;
      rockets.push({
        x: random(0.04, 0.96) * width,
        y: height,
        vx: 0,
        vy: -random(0.7, 0.95) * height,
        target,
        color: '#ffe9b0'
      });
    };

    const tick = now => {
      // after a pause, such as a hidden tab, carry on instead of jumping ahead
      const seconds = Math.min((now - (last ?? now)) / 1000, 0.05);
      last = now;

      untilLaunch -= seconds;
      if (untilLaunch <= 0) {
        launch();
        untilLaunch = random(0.35, 0.9);
      }

      rockets.forEach(rocket => { rocket.y += rocket.vy * seconds; });
      rockets.filter(rocket => rocket.y <= rocket.target)
        .forEach(rocket => sparks.push(...explode(rocket.x, rocket.y)));
      rockets = rockets.filter(rocket => rocket.y > rocket.target);

      sparks.forEach(spark => moveSpark(spark, seconds));
      sparks = sparks.filter(spark => spark.age < spark.life);

      draw();
      frame = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas className="fireworks" ref={canvasRef} aria-hidden="true"/>;
}

export default Fireworks;
