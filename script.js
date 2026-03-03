const colors = [
        "#ff1744",
        "#ff9100",
        "#ffea00",
        "#00c853",
        "#2979ff",
        "#d500f9",
      ];

      function firework(x, y) {
        const particles = 70;
        const radius = 240;
        for (let i = 0; i < particles; i++) {
          const p = document.createElement("div");
          p.className = "firework";
          const angle = Math.random() * 2 * Math.PI;
          const distance = Math.random() * radius;
          p.style.left = x + "px";
          p.style.top = y + "px";
          p.style.background =
            colors[Math.floor(Math.random() * colors.length)];
          p.style.setProperty("--x", Math.cos(angle) * distance + "px");
          p.style.setProperty("--y", Math.sin(angle) * distance + "px");
          document.body.appendChild(p);
          setTimeout(() => p.remove(), 1400);
        }
      }

      function splash(x, y) {
        for (let i = 0; i < 6; i++) {
          const s = document.createElement("div");
          s.className = "splash";
          s.style.left = x + "px";
          s.style.top = y + "px";
          s.style.background =
            colors[Math.floor(Math.random() * colors.length)];
          document.body.appendChild(s);
          setTimeout(() => s.remove(), 1100);
        }
      }

      document.addEventListener("click", (e) => {
        firework(e.clientX, e.clientY);
        splash(e.clientX, e.clientY);
      });

      setInterval(() => {
        const x = Math.random() * innerWidth;
        const y = Math.random() * innerHeight;
        firework(x, y);
        splash(x, y);
      }, 2500);

      document.getElementById("year").textContent = new Date().getFullYear();