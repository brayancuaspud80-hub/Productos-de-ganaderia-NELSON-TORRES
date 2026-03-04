// ============================================
//  PRODUCTOS DE GANADERÍA — ENHANCED MAIN JS
// ============================================

/* ---- PRELOADER ---- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(() => preloader.remove(), 600);
    }
  }, 1800);
});

/* ---- Navbar scroll ---- */
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
});
if (scrollTopBtn) scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---- Mobile hamburger ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });
  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) navLinks.classList.remove('open');
  });
}

/* ---- Intersection Observer: fade-in ---- */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach(el => fadeObserver.observe(el));

/* ---- Animated Counters ---- */
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { el.textContent = target + '+'; clearInterval(timer); }
    else el.textContent = Math.floor(current);
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ---- Toast ---- */
function showToast(msg, duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ---- Modal ---- */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

function openModal(data) {
  if (!modalOverlay) return;
  document.getElementById('modalIcon').textContent = data.icon;
  document.getElementById('modalTitle').textContent = data.name;
  document.getElementById('modalCat').textContent = data.category;
  document.getElementById('modalDesc').textContent = data.desc;
  const usesEl = document.getElementById('modalUses');
  usesEl.innerHTML = data.uses.map(u => `<li>${u}</li>`).join('');
  // set background gradient for modal header
  const headerBg = document.querySelector('.modal-header-bg');
  if (headerBg) headerBg.style.background = data.color || 'linear-gradient(135deg, #1a4a2e, #2d7a4f)';
  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function attachProductClicks() {
  document.querySelectorAll('[data-product]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.product;
      const data = PRODUCTS[key];
      if (data) openModal(data);
      else showToast('ℹ️ Información no disponible');
    });
  });
}

/* ============================================
   PRODUCT DATA (completo)
   ============================================ */
const PRODUCTS = {
  // — Origen Animal —
  carne: {
    icon: '🥩', name: 'Carne de Res',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#4a2c0a,#8b5e2b)',
    desc: 'La carne de res es uno de los principales productos de la ganadería bovina. Rica en proteínas de alto valor biológico, hierro hemo, zinc y vitaminas del complejo B (especialmente B12). Se obtiene de bovinos sacrificados bajo normas sanitarias establecidas.',
    uses: ['Alimentación humana directa', 'Restaurantes y hoteles', 'Industrias procesadoras', 'Embutidos y derivados', 'Exportación internacional']
  },
  leche: {
    icon: '🥛', name: 'Leche y Derivados',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#1a6fa0,#2894c8)',
    desc: 'La leche es el producto estrella de la ganadería lechera. Fuente completa de calcio, proteínas y vitaminas D. Se puede consumir fresca o procesada en derivados lácteos: queso, mantequilla, yogur, crema de leche y suero de leche.',
    uses: ['Consumo directo', 'Queso fresco y maduro', 'Mantequilla y crema', 'Yogur y kéfir', 'Industria pastelera']
  },
  cuero: {
    icon: '🦬', name: 'Cuero y Pieles',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#5d4037,#8d6e63)',
    desc: 'El cuero bovino es un subproducto de alto valor económico. Tras el proceso de curtido con taninos o cromo, se transforma en materia prima para la industria del calzado, la marroquinería y los accesorios de moda.',
    uses: ['Calzado y botas', 'Bolsos y maletines', 'Cinturones y accesorios', 'Tapicería de vehículos', 'Artesanía rural']
  },
  huevo: {
    icon: '🥚', name: 'Huevos de Gallina',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#e65100,#f57c00)',
    desc: 'Los huevos son uno de los alimentos más completos desde el punto de vista nutricional. Aportan proteínas completas, vitamina D, colina y ácidos grasos esenciales. Se clasifican por tamaño (AA, A, B) y sistema de producción.',
    uses: ['Alimentación directa', 'Industria pastelera', 'Producción de mayonesa', 'Industria farmacéutica', 'Cosméticos naturales']
  },
  lana: {
    icon: '🧶', name: 'Lana y Fibras',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#6a1b9a,#8e24aa)',
    desc: 'La lana de oveja es una fibra natural de alta calidad usada en la industria textil. Es naturalmente aislante, resistente al fuego, absorbe la humedad sin sentirse mojada y es completamente biodegradable.',
    uses: ['Tejidos y ropa abrigada', 'Alfombras y tapetes', 'Mantas y cobertores', 'Colchones naturales', 'Artesanía andina']
  },
  miel: {
    icon: '🍯', name: 'Miel de Abeja',
    category: 'Productos de Origen Animal',
    color: 'linear-gradient(135deg,#f57f17,#f9a825)',
    desc: 'Producto natural producido por las abejas a partir del néctar de flores. Posee propiedades antioxidantes, antibacterianas y energizantes. La apicultura es una actividad complementaria y muy rentable en las fincas ganaderas.',
    uses: ['Endulzante natural', 'Medicina natural y herbal', 'Industria cosmética', 'Repostería y bebidas', 'Exportación premium']
  },
  // — Alimentos —
  forraje: {
    icon: '🌾', name: 'Forrajes y Pastos',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#1b5e20,#2e7d32)',
    desc: 'Los forrajes son la base fundamental de la alimentación del ganado bovino. Incluyen pastos naturales, pastos mejorados (brachiaria, maralfalfa, rey grass), heno y ensilaje. Una buena gestión forrajera es clave para reducir costos.',
    uses: ['Bovinos de carne', 'Bovinos lecheros', 'Ovinos y caprinos', 'Equinos y mulares', 'Animales en todas las etapas']
  },
  concentrado: {
    icon: '🌽', name: 'Concentrados y Balanceados',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#e65100,#bf360c)',
    desc: 'Los concentrados son alimentos compuestos con alta densidad nutricional: maíz, soya, salvado, melaza, vitaminas y minerales. Complementan la dieta de pasto y mejoran la tasa de conversión alimenticia y la productividad del hato.',
    uses: ['Vacas lecheras de alta producción', 'Engorde de novillos', 'Cerdos en todas las etapas', 'Aves de postura y carne', 'Terneros en destete']
  },
  sal: {
    icon: '🧂', name: 'Sales Minerales',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#0277bd,#0288d1)',
    desc: 'Las sales minerales son indispensables para el metabolismo, la reproducción y la salud del ganado. Contienen calcio, fósforo, magnesio, selenio, zinc, cobre y otros oligoelementos esenciales. Se ofrecen a libre consumo.',
    uses: ['Prevención de deficiencias', 'Mejora reproductiva', 'Aumento de producción láctea', 'Todos los rumiantes', 'Libre consumo en potrero']
  },
  vitaminas: {
    icon: '💊', name: 'Suplementos Vitamínicos',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#880e4f,#c2185b)',
    desc: 'Los suplementos vitamínicos compensan las deficiencias dietéticas, especialmente en épocas de sequía cuando el valor nutricional del pasto baja. La vitamina A es esencial para la visión y reproducción, la D para el metabolismo del calcio y la E como antioxidante.',
    uses: ['Vacas en gestación', 'Terneros recién nacidos', 'Animales débiles o enfermos', 'Épocas de sequía', 'Posparto inmediato']
  },
  melaza: {
    icon: '🫙', name: 'Melaza y Subproductos',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#3e2723,#4e342e)',
    desc: 'La melaza es un subproducto de la caña de azúcar rico en energía, azúcares fermentables y algunos minerales. Se usa mezclada con urea para síntesis proteica ruminal, o en bloques multinutricionales de bajo costo.',
    uses: ['Bloques multinutricionales', 'Ensilaje de maíz', 'Palatabilidad de raciones', 'Energía en vacas lecheras', 'Engorde de bovinos']
  },
  heno: {
    icon: '🌿', name: 'Heno y Ensilaje',
    category: 'Alimentos y Nutrición Animal',
    color: 'linear-gradient(135deg,#33691e,#558b2f)',
    desc: 'El heno es pasto cortado y secado al sol hasta un contenido de humedad inferior al 15%. El ensilaje es pasto fermentado en condiciones anaerobias (silo), que conserva mejor el valor nutricional y es ideal para la época seca.',
    uses: ['Reserva forrajera', 'Época seca o invernal', 'Ganado lechero', 'Ovinos y caprinos', 'Transporte y comercialización']
  },
  // — Veterinaria —
  vacuna: {
    icon: '💉', name: 'Vacunas Ganaderas',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#880e4f,#ad1457)',
    desc: 'Las vacunas son el método más eficaz y económico para prevenir enfermedades infecciosas en el ganado. El calendario de vacunación incluye fiebre aftosa (obligatoria), brucelosis, ántrax, rabia bovina, clostridiosis y otras según la zona geográfica.',
    uses: ['Prevención fiebre aftosa', 'Brucelosis en hembras', 'Ántrax y carbunco', 'Rabia bovina', 'Clostridiosis y enterotoxemia']
  },
  antibiotico: {
    icon: '🔬', name: 'Antibióticos Veterinarios',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#1a237e,#283593)',
    desc: 'Los antibióticos combaten infecciones bacterianas en el ganado: neumonías, mastitis, metritis y otras. Los más usados son oxitetraciclina, amoxicilina, penicilina y florfenicol. Su uso debe ser siempre bajo prescripción y diagnóstico veterinario.',
    uses: ['Neumonías bovinas', 'Mastitis clínica', 'Infecciones posparto', 'Heridas con infección', 'Indicación veterinaria']
  },
  ivermectina: {
    icon: '🧪', name: 'Ivermectina',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#004d40,#00695c)',
    desc: 'La ivermectina es el antiparasitario de amplio espectro más utilizado en ganadería mundial. Actúa contra parásitos internos (nematodos gastrointestinales, pulmonares, hipodermia) y externos (garrapatas, piojos, sarna). Disponible inyectable y pour-on.',
    uses: ['Nematodos internos', 'Control de garrapatas', 'Piojos y sarna', 'Hipodermia y bots', 'Bovinos, porcinos y ovinos']
  },
  garrapaticida: {
    icon: '🐛', name: 'Garrapaticidas',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#4a148c,#6a1b9a)',
    desc: 'Las garrapatas son uno de los parásitos más dañinos en la ganadería tropical. Transmiten enfermedades como babesiosis y anaplasmosis, reducen la producción de leche y carne. Los garrapaticidas modernos son organofosforados, amidinas o piretroides.',
    uses: ['Baño por inmersión', 'Aspersión manual', 'Pour-on dorsal', 'Todos los bovinos periódicamente', 'Control en épocas de lluvia']
  },
  suero: {
    icon: '🩺', name: 'Sueros y Vitaminas Inyectables',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#01579b,#0277bd)',
    desc: 'Los sueros vitamínicos inyectables se usan para tratar deficiencias nutricionales agudas, recuperar animales debilitados, apoyar el parto y el período posparto. Contienen vitaminas A, D, E, B12 y complejos multivitamínicos en solución acuosa.',
    uses: ['Animales desnutridos', 'Soporte posparto', 'Terneros recién nacidos', 'Recuperación postoperatoria', 'Stress del transporte']
  },
  bisturi: {
    icon: '🔧', name: 'Material Veterinario',
    category: 'Insumos Veterinarios',
    color: 'linear-gradient(135deg,#37474f,#455a64)',
    desc: 'El material veterinario incluye todo el instrumental necesario para el trabajo en campo: jeringas de 10, 20 y 50 ml, agujas hipodérmicas, guantes obstétricos, bisturís, termómetros rectales, estetoscopios y kits completos de inseminación artificial.',
    uses: ['Aplicación de medicamentos', 'Inseminación artificial', 'Curación y vendaje', 'Diagnóstico clínico', 'Cirugía veterinaria menor']
  },
  // — Equipos —
  ordenho: {
    icon: '🪣', name: 'Equipos de Ordeño',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#6a1b9a,#7b1fa2)',
    desc: 'Los equipos de ordeño abarcan desde el ordeño manual tradicional con baldes y pezoneras hasta sistemas mecánicos individuales o de sala. La mecanización del ordeño mejora significativamente la higiene, reduce la mastitis y aumenta la eficiencia de la mano de obra.',
    uses: ['Fincas pequeñas y medianas', 'Hatos lecheros especializados', 'Mejora de calidad de leche', 'Reducción de mastitis', 'Cumplimiento de normas higiénicas']
  },
  cerca: {
    icon: '🏗️', name: 'Cercas y Corrales',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#1b5e20,#2e7d32)',
    desc: 'Las cercas son infraestructura básica de cualquier finca ganadera. Permiten dividir potreros para rotación, confinamiento temporal y protección de cultivos. Los materiales van desde el alambre de púas convencional hasta vallas eléctricas de alto rendimiento.',
    uses: ['División de potreros', 'Corrales de manejo', 'Cercas eléctricas', 'Protección de fuentes de agua', 'Separación de categorías animales']
  },
  herramientas: {
    icon: '🔨', name: 'Herramientas Ganaderas',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#bf360c,#d84315)',
    desc: 'Las herramientas ganaderas comprenden todo el instrumental de manejo diario: descornadores, marcadores a fuego o congelación, bozales, lazos, garrochas, sogas y cintas pesaganado. Son herramientas de uso cotidiano en cualquier finca.',
    uses: ['Descorne de terneros', 'Identificación individual', 'Sujeción para tratamientos', 'Pesaje periódico', 'Manejo seguro del ganado']
  },
  insem: {
    icon: '🧊', name: 'Equipo de Inseminación Artificial',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#01579b,#0277bd)',
    desc: 'La inseminación artificial (IA) es la biotecnología reproductiva más utilizada para mejorar la genética de los hatos. El equipo incluye tanques de nitrógeno líquido para almacenar pajillas de semen, pistolas de inseminación, fundas, pinzas y termo para descongelamiento.',
    uses: ['Mejora genética del hato', 'Uso de semen de toros superiores', 'Bovinos lecheros y de carne', 'Reducción del costo de toros', 'Sincronización de celos']
  },
  establo: {
    icon: '🏠', name: 'Infraestructura de Establo',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#4e342e,#6d4c41)',
    desc: 'La infraestructura adecuada protege al ganado de las condiciones climáticas adversas, facilita el manejo diario y mejora el rendimiento productivo. Incluye comederos, bebederos automáticos, sombreaderos, manga de manejo, bañadero y sala de ordeño.',
    uses: ['Alojamiento y protección animal', 'Comederos y bebederos', 'Sala de ordeño higiénica', 'Terneros recién nacidos', 'Eficiencia del trabajo diario']
  },
  desinfec: {
    icon: '🧴', name: 'Desinfectantes y Limpieza',
    category: 'Equipos y Herramientas',
    color: 'linear-gradient(135deg,#006064,#00838f)',
    desc: 'Los desinfectantes son esenciales para la bioseguridad de la finca y la calidad de la leche. Se usan en el presellar y postsellado de pezones (yodo al 0.5-1%), limpieza de equipos de ordeño (detergentes alcalinos y ácidos), y desinfección de instalaciones (cal, formol, cloro).',
    uses: ['Preselling y postselling', 'Limpieza de equipos ordeño', 'Desinfección de instalaciones', 'Prevención mastitis', 'Cumplimiento normas lácteas']
  }
};

/* ============================================
   CATALOG: FILTER
   ============================================ */
function initCatalog() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('catalogSearch');
  const allCards = document.querySelectorAll('.product-card');
  const countEl = document.getElementById('productCount');

  if (!filterBtns.length) return;

  function applyFilters() {
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    const searchVal = searchInput ? searchInput.value.toLowerCase().trim() : '';
    let visible = 0;
    allCards.forEach(card => {
      const catOk = activeFilter === 'all' || card.dataset.category === activeFilter;
      const name = (card.dataset.name || '').toLowerCase();
      const desc = (card.dataset.desc || '').toLowerCase();
      const srchOk = !searchVal || name.includes(searchVal) || desc.includes(searchVal);
      const show = catOk && srchOk;
      card.classList.toggle('hidden-item', !show);
      if (show) visible++;
    });
    if (countEl) countEl.textContent = visible + ' productos';
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyFilters);
}

/* ---- Contact form ---- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    const s = document.getElementById('formSuccess');
    if (s) s.style.display = 'block';
  });
}

/* ---- Catalog URL params ---- */
function initCatalogFromURL() {
  const params = new URLSearchParams(window.location.search);
  const filter = params.get('filter');
  const search = params.get('search');
  if (filter) {
    const btn = document.querySelector(`.filter-btn[data-filter="${filter}"]`);
    if (btn) btn.click();
  }
  const si = document.getElementById('catalogSearch');
  if (search && si) {
    si.value = search;
    setTimeout(() => si.dispatchEvent(new Event('input')), 150);
  }
}

/* ---- Init all ---- */
document.addEventListener('DOMContentLoaded', () => {
  attachProductClicks();
  initCatalog();
  initContactForm();
  initCatalogFromURL();
});
