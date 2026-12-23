(function () {
  const app = (window.HikmaApp = window.HikmaApp || {});

  const SPARK_COLORS = {
    light: ['rgba(2, 132, 199, ', 'rgba(29, 78, 216, ', 'rgba(15, 23, 42, ', 'rgba(180, 83, 9, '],
    dark: ['rgba(0, 210, 255, ', 'rgba(14, 165, 233, ', 'rgba(255, 255, 255, ', 'rgba(186, 230, 253, ']
  };

  const PARTICLE_COLORS = {
    light: [
      'rgba(180, 83, 9, 0.38)', 'rgba(29, 78, 216, 0.35)', 'rgba(219, 39, 119, 0.32)',
      'rgba(4, 120, 87, 0.32)', 'rgba(15, 23, 42, 0.28)'
    ],
    dark: [
      'rgba(212, 175, 55, 0.22)', 'rgba(59, 130, 246, 0.20)', 'rgba(236, 72, 153, 0.18)',
      'rgba(16, 185, 129, 0.16)', 'rgba(255, 255, 255, 0.15)'
    ]
  };

  const ACADEMIC_ITEMS = [
    'E = mc²', '∫ f(x) dx', 'a² + b² = c²', '∇ × E = -∂B/∂t', '[A][B] = [C]',
    '[cosθ -sinθ; sinθ cosθ]', 'A·x = λ·x', 'det(A) = ad - bc', 'A × A⁻¹ = I',
    '[1 0; 0 1]', 'Σ aᵢⱼbⱼₖ', 'det(A - λI) = 0', "[x' y']ᵀ = R(θ)[x y]ᵀ",
    'Aᵀ · A = I', 'lim (x→0) sin(x)/x = 1', '∑ xᵢ = Nμ', 'i² = -1', 'F = ma',
    'sin²θ + cos²θ = 1', 'PV = nRT', 'H₂O & CO₂', 'λ = h / p', 'Δx · Δp ≥ ℏ/2',
    'π ≈ 3.1415', 'e^(iπ) + 1 = 0', 'x = (-b ± √Δ) / 2a', 'Ψ(x,t)', 'Ω = V / I',
    '∮ B·dl = μ₀I', '√', '∫', '∑', 'π', 'Ω', 'θ', '∞', 'λ', 'Δ', 'Ψ', 'Φ', 'α', 'β', 'γ', 'δ'
  ];

  const SHAPE_TYPES = ['flask', 'atom', 'dna'];

  function isLightTheme() {
    return document.documentElement.classList.contains('light-theme');
  }

  function drawShape(ctx, shapeType, size) {
    if (shapeType === 'flask') {
      ctx.beginPath();
      ctx.moveTo(-size * 0.16, -size * 0.4);
      ctx.lineTo(size * 0.16, -size * 0.4);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-size * 0.1, -size * 0.4);
      ctx.lineTo(-size * 0.1, -size * 0.1);
      ctx.lineTo(-size * 0.4, size * 0.4);
      ctx.lineTo(size * 0.4, size * 0.4);
      ctx.lineTo(size * 0.1, -size * 0.1);
      ctx.lineTo(size * 0.1, -size * 0.4);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-size * 0.22, 0.1 * size);
      ctx.lineTo(size * 0.22, 0.1 * size);
      ctx.lineTo(size * 0.36, size * 0.36);
      ctx.lineTo(-size * 0.36, size * 0.36);
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === 'atom') {
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.58, size * 0.2, Math.PI / 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, size * 0.58, size * 0.2, -Math.PI / 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (shapeType === 'dna') {
      ctx.beginPath();
      for (let i = -14; i <= 14; i++) {
        const y = Math.sin(i * 0.38) * 5;
        if (i === -14) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      ctx.beginPath();
      for (let i = -14; i <= 14; i++) {
        const y = -Math.sin(i * 0.38) * 5;
        if (i === -14) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      for (let i = -10; i <= 10; i += 5) {
        const y = Math.sin(i * 0.38) * 5;
        ctx.beginPath();
        ctx.moveTo(i, y);
        ctx.lineTo(i, -y);
        ctx.stroke();
      }
    }
  }

  app.initPhysicsCanvas = function (canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let canvasRect = canvas.getBoundingClientRect();

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      canvasRect = canvas.getBoundingClientRect();
    });

    window.addEventListener('scroll', () => {
      canvasRect = canvas.getBoundingClientRect();
    }, { passive: true });

    const particleCount = width < 768
      ? Math.min(15, Math.floor((width * height) / 9000))
      : Math.min(65, Math.floor((width * height) / 18000));

    const sparks = [];
    const mouse = { x: null, y: null, radius: 100 };

    class Spark {
      constructor(x, y, isShockwave = false) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = isShockwave ? Math.random() * 4.5 + 2 : Math.random() * 1.5 + 0.4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.size = Math.random() * 3 + 1.2;
        this.alpha = 1.0;
        this.decay = isShockwave ? Math.random() * 0.015 + 0.01 : Math.random() * 0.025 + 0.015;
        this.colorIndex = Math.floor(Math.random() * 4);
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const palette = isLightTheme() ? SPARK_COLORS.light : SPARK_COLORS.dark;
        ctx.fillStyle = palette[this.colorIndex] + this.alpha + ')';
        ctx.fill();
        ctx.restore();
      }
    }

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.baseVx = this.vx;
        this.baseVy = this.vy;
        this.mode = Math.random() > 0.45 ? 'equation' : 'shape';

        if (this.mode === 'equation') {
          this.text = ACADEMIC_ITEMS[Math.floor(Math.random() * ACADEMIC_ITEMS.length)];
          this.fontSize = Math.random() * 5 + 11;
          this.size = this.text.length * this.fontSize * 0.5;
          this.angle = (Math.random() - 0.5) * 0.35;
        } else {
          this.shapeType = SHAPE_TYPES[Math.floor(Math.random() * SHAPE_TYPES.length)];
          this.size = Math.random() * 8 + 18;
          this.angle = Math.random() * Math.PI * 2;
        }

        this.colorIndex = Math.floor(Math.random() * 5);
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        const isLight = isLightTheme();
        const color = (isLight ? PARTICLE_COLORS.light : PARTICLE_COLORS.dark)[this.colorIndex];
        ctx.fillStyle = color;
        ctx.strokeStyle = color;
        ctx.lineWidth = isLight ? 1.8 : 1.4;

        if (this.mode === 'equation') {
          ctx.font = `${isLight ? '600' : '500'} ${this.fontSize}px 'Readex Pro', sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(this.text, 0, 0);
        } else {
          drawShape(ctx, this.shapeType, this.size);
        }
        ctx.restore();
      }

      update() {
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force * 3.5;
            this.vy += Math.sin(angle) * force * 3.5;
          }
        }

        this.vx += (this.baseVx - this.vx) * 0.04;
        this.vy += (this.baseVy - this.vy) * 0.04;
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < -this.size) this.x = width + this.size;
        else if (this.x > width + this.size) this.x = -this.size;

        if (this.y < -this.size) this.y = height + this.size;
        else if (this.y > height + this.size) this.y = -this.size;
      }
    }

    const particles = Array.from({ length: particleCount }, () => new Particle());

    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 768 || !canvasRect) return;
      const x = e.clientX - canvasRect.left;
      const y = e.clientY - canvasRect.top;

      if (x >= 0 && x <= canvasRect.width && y >= 0 && y <= canvasRect.height) {
        mouse.x = x;
        mouse.y = y;
        if (width >= 768 && Math.random() > 0.65) {
          sparks.push(new Spark(mouse.x, mouse.y));
        }
      } else {
        mouse.x = null;
        mouse.y = null;
      }
    });

    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    window.addEventListener('click', (e) => {
      if (!canvasRect) return;
      const clickX = e.clientX - canvasRect.left;
      const clickY = e.clientY - canvasRect.top;

      if (clickX >= 0 && clickX <= canvasRect.width && clickY >= 0 && clickY <= canvasRect.height) {
        particles.forEach((p) => {
          const dx = p.x - clickX;
          const dy = p.y - clickY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 250) {
            const force = (250 - dist) / 12;
            const angle = Math.atan2(dy, dx);
            p.vx += Math.cos(angle) * force;
            p.vy += Math.sin(angle) * force;
          }
        });

        const count = width < 768 ? 12 : 28;
        for (let i = 0; i < count; i++) {
          sparks.push(new Spark(clickX, clickY, true));
        }
      }
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].draw();
        particles[i].update();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        sparks[i].update();
        if (sparks[i].alpha <= 0) {
          sparks.splice(i, 1);
        } else {
          sparks[i].draw();
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  };
})();
