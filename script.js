const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(r => observer.observe(r));

  // ─── MODAL DATA ───
  const certs = {
    lks: {
      tag: 'LKS 2026',
      title: 'LKS Tingkat Kota Malang',
      sub: 'IT Software Solution for Business',
      issuer: 'Dinas Pendidikan Kota Malang',
      year: '2026',
      img: 'sertifikat_lks.jpeg',
      desc: 'Peserta Lomba Kompetensi Siswa (LKS) tingkat Kota Malang bidang IT Software Solution for Business. Lomba ini menguji kemampuan dalam merancang dan membangun solusi perangkat lunak untuk kebutuhan bisnis nyata.'
    },
    bootcamp: {
      tag: 'Bootcamp 2026',
      title: 'Bootcamp LKS SMK Tahun 2026',
      sub: 'PT Universal Big Data (UBIG)',
      issuer: 'PT Universal Big Data (UBIG)',
      year: '2026',
      img: 'bootcamp_ubig.jpeg',
      desc: 'Menyelesaikan program Bootcamp LKS SMK yang diselenggarakan oleh PT Universal Big Data (UBIG). Program ini membekali peserta dengan skill teknis dan metodologi pengembangan software yang digunakan di industri.'
    },
  };

  function openModal(id) {
    const c = certs[id];
    document.getElementById('modal-content').innerHTML = `
      <div style="
        background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
        border-radius: 10px;
        aspect-ratio: 16/9;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        color: #3730a3;
        font-size: 0.78rem;
        font-weight: 600;
      ">
      <img src="${c.img}" 
           style="width:100%; height:100%; object-fit:cover;" />
       
      </div>
      <span style="
        display:inline-block;
        font-size:0.65rem;font-weight:700;
        letter-spacing:0.1em;text-transform:uppercase;
        background:#e0e7ff;color:#3730a3;
        padding:0.2rem 0.65rem;border-radius:100px;
        margin-bottom:0.75rem;
      ">${c.tag}</span>
      <h3 style="font-family:'DM Serif Display',serif;font-size:1.3rem;margin-bottom:0.2rem;color:#1a1824;">${c.title}</h3>
      <p style="font-size:0.8rem;color:#6366f1;font-weight:600;margin-bottom:0.2rem;">${c.sub}</p>
      <p style="font-size:0.75rem;color:#7a7568;margin-bottom:1rem;">${c.issuer} · ${c.year}</p>
      <p style="color:#7a7568;line-height:1.75;font-size:0.88rem;">${c.desc}</p>
    `;
    document.getElementById('modal').classList.add('active');
  }

  function closeModal(e) {
    if (e.target === document.getElementById('modal')) closeModalDirect();
  }

  function closeModalDirect() {
    document.getElementById('modal').classList.remove('active');
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModalDirect();
  });

  function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
  }

  function closeMenu() {
    document.getElementById("navLinks").classList.remove("active");
  }