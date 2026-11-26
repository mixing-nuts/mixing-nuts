import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useProductsByCategory } from '../hooks/useProducts';
import { getAllCategories } from '../services/categories';
import ProductCard from '../components/products/ProductCard';
import FeaturedProducts from '../components/products/FeaturedProducts';
import MobileSlider from '../components/ui/MobileSlider';
import ContactCta from '../components/sections/ContactCta';
import Spinner from '../components/ui/Spinner';
import CategoryImage from '../components/ui/CategoryImage';
import './Home.css';

const HERO_VIDEO = '/images/hero-animated.mp4';
const HERO_FALLBACK = '/images/hero-animated-fallback.webp';

const REVIEW_URL = 'https://g.page/r/CadLfh4ZQYTkEAI/review';

const TESTIMONIALS = [
  {
    author: 'Camila Bazzano',
    text: 'Un emprendimiento hermoso y productos de excelente calidad! Se nota el cuidado y la dedicación en cada detalle. Todo fresco, rico y a muy buenos precios. ¡Súper recomendable!',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Melody Monzon',
    text: 'Excelente producto, responden enseguida y cuenta con envío. Lo más destacado es la calidad de los productos. Súper recomendable.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Jose Monzon',
    text: 'Excelentes productos, muy buena calidad a buen precio. La entrega fue rápida en el tiempo acordado.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Ariana Fontenla',
    text: 'Productos súper frescos, de buena calidad y a muy buen precio. Súper recomiendo',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Daniel Martinez',
    text: '¡Me encantaron! Llegaron súper frescos y crocantes, con un sabor riquísimo. Ideales para picar en la oficina. ¡Ya los volví a pedir!',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Lucho Landola',
    text: 'Muy buenos productos y precios.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Nicolas Agrelo',
    text: 'Excelentes productos y atención.',
    rating: 5,
    source: 'Google',
  },
  {
    author: 'Fran Chiri',
    text: 'Muy buenos productos, excelente calidad y precios súper buenos. Además, tienen envío gratis en Zona Norte. ¡Muy recomendable!',
    rating: 5,
    source: 'Google',
  },
];

const AVERAGE_RATING = (
  TESTIMONIALS.reduce((total, testimonial) => total + testimonial.rating, 0) / TESTIMONIALS.length
).toFixed(1);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const Home = () => {
  const { products: mixProducts, loading } = useProductsByCategory('Mixes');
  const [categories, setCategories] = useState([]);
  const [heroVideoAvailable, setHeroVideoAvailable] = useState(() => !prefersReducedMotion());
  const sectionsRef = useRef([]);

  useEffect(() => {
    getAllCategories().then(setCategories);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section--visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionsRef.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const addSectionRef = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__container container">
          <div className="hero__content">
            <span className="hero__tag">Frutos secos - mixes - mas para disfrutar</span>
            <h1 className="hero__title">
              Elegi rico. <span className="hero__title-highlight">Elegi Mixing Nuts</span>
            </h1>
            <p className="hero__subtitle">
              Frutos secos, frutas deshidratadas y mixes premium.
              Hace tu pedido online y recibilo sin costo en zona norte.
            </p>
          </div>
          <div className="hero__visual">
            <div className="hero__image-wrapper">
              <div className="hero__blob"></div>
              {heroVideoAvailable ? (
                <video
                  className="hero__video"
                  src={HERO_VIDEO}
                  poster={HERO_FALLBACK}
                  title="Frutos secos y mixes Mixing Nuts Buenos Aires"
                  aria-label="Frutos secos y mixes"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onError={() => setHeroVideoAvailable(false)}
                />
              ) : (
                <img
                  src={HERO_FALLBACK}
                  alt="Frutos secos y mixes"
                  title="Frutos secos y mixes Mixing Nuts Buenos Aires"
                  className="hero__image"
                  decoding="async"
                />
              )}
            </div>
          </div>
          <div className="hero__cta">
            <Link to="/productos" className="btn btn-primary btn-lg" title="Ver todos nuestros productos">
              Ver productos
            </Link>
            <Link to="/productos?categoria=mixes" className="btn btn-outline btn-lg" title="Comprar mixes de frutos secos">
              Conocé nuestros mixes
            </Link>
          </div>
        </div>
        <div className="hero__decoration">
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path d="M0,80 C120,180 240,-20 360,80 C480,180 600,-20 720,80 C840,180 960,-20 1080,80 C1200,180 1320,-20 1440,80 L1440,200 L0,200Z" fill="var(--color-primary-light)" opacity="0.5"/>
            <path d="M0,100 C120,200 240,0 360,100 C480,200 600,0 720,100 C840,200 960,0 1080,100 C1200,200 1320,0 1440,100 L1440,200 L0,200Z" fill="currentColor"/>
          </svg>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits section" ref={addSectionRef}>
        <div className="container">
          <h2 className="section-title">¿Por qué Mixing Nuts?</h2>
          <MobileSlider gridClass="benefits-grid">
            <div className="benefit">
              <div className="benefit__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="benefit__title">Calidad seleccionada</h3>
              <p className="benefit__text">Productos elegidos a mano para que disfrutes cada compra.</p>
            </div>
            <div className="benefit">
              <div className="benefit__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3 className="benefit__title">Buenos precios</h3>
              <p className="benefit__text">Calidad premium al mejor precio, sin gastar un peso de más.</p>
            </div>
            <div className="benefit">
              <div className="benefit__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7z"/>
                  <circle cx="7" cy="18" r="2"/>
                  <circle cx="17" cy="18" r="2"/>
                </svg>
              </div>
              <h3 className="benefit__title">Envío sin cargo</h3>
              <p className="benefit__text">Envío gratis en compras superiores a $35.000 en zona norte.</p>
            </div>
            <div className="benefit benefit--only-mobile">
              <div className="benefit__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <h3 className="benefit__title">Entrega inmediata</h3>
              <p className="benefit__text">Recibí tu pedido al toque: sin largas esperas ni demoras.</p>
            </div>
          </MobileSlider>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section" ref={addSectionRef}>
        <div className="container">
          <h2 className="section-title">Comprá frutos secos, mixes y productos naturales</h2>
          <p className="section-subtitle">Encontrá almendras, nueces, deshidratados, aceites, harinas y más en un solo lugar.</p>
          <div className="categories__grid">
            {loading ? (
              <Spinner />
            ) : categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/productos?categoria=${cat.slug}`}
                className="category-circle"
              >
                <div className="category-circle__image">
                  <CategoryImage category={cat} title={`Categoría ${cat.nombre} - Frutos secos`} />
                </div>
                <span className="category-circle__name">{cat.nombre}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial 1 */}
      <section className="editorial editorial--snack editorial--snack--alt section" ref={addSectionRef}>
        <div className="container">
          <div className="editorial__grid editorial__grid--reverse">
            <div className="editorial__visual">
              <div className="editorial__glow" aria-hidden="true"></div>
              <div className="editorial__frame">
                <img
                  src="/images/pausa-saludable.jpeg"
                  alt="Frutos secos seleccionados"
                  title="Nuestra selección de frutos secos premium"
                  className="editorial__img"
                />
                <span className="editorial__badge">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Tu pausa saludable
                </span>
              </div>
              <span className="editorial__chip editorial__chip--top" aria-hidden="true">Buenos precios</span>
              <span className="editorial__chip editorial__chip--bottom" aria-hidden="true">Entrega rápida</span>
            </div>
            <div className="editorial__content">
              <span className="editorial__tag">¿Quiénes somos?</span>
              <h2 className="editorial__title">Tu pausa saludable, a un solo click</h2>
              <p className="editorial__text">
                En Mixing Nuts creemos que elegir algo rico también puede ser simple.
                Seleccionamos productos de calidad y variedad para que encuentres eso que buscas,
                a buenos precios y con la comodidad de recibir tu pedido rápidamente.
              </p>
              <ul className="editorial__list">
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Calidad y variedad en cada pedido
                </li>
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Pedido simple, entrega sin vueltas
                </li>
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  envíos a todo el país
                </li>
              </ul>
              <Link to="/nosotros" className="btn btn-outline" title="Conocé nuestra historia">
                Conocé más
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Editorial 2 */}
      <section className="editorial editorial--snack section" ref={addSectionRef}>
        <div className="container">
          <div className="editorial__grid">
            <div className="editorial__content">
              <span className="editorial__tag">Calidad garantizada</span>
              <h2 className="editorial__title">Elegimos antes de ofrecer</h2>
              <p className="editorial__text">
                Cada producto que incorporamos a Mixing Nuts pasa por un proceso de selección.
                Buscamos trabajar con proveedores que cumplan con lo que queremos ofrecer: buena calidad,
                buen sabor y origen claro.
              </p>
              <ul className="editorial__list">
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Selección producto por producto
                </li>
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Frutos secos, deshidratados y mixes
                </li>
                <li className="editorial__list-item">
                  <span className="editorial__list-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  Consultanos por lista mayorista
                </li>
              </ul>
              <Link to="/productos" className="btn btn-outline" title="Explorar catálogo de productos">
                Explorar productos
              </Link>
            </div>
            <div className="editorial__visual">
              <div className="editorial__glow" aria-hidden="true"></div>
              <div className="editorial__frame">
                <video
                  className="editorial__video"
                  src="/images/merienda-gif.mp4"
                  poster="/images/back-1.webp"
                  title="Armando tu merienda con frutos secos"
                  aria-label="Armando tu merienda con frutos secos"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
                <span className="editorial__badge">
                  <span className="editorial__badge-dot" aria-hidden="true"></span>
                  Merienda en minutos
                </span>
              </div>
              <span className="editorial__chip editorial__chip--top" aria-hidden="true">100% natural</span>
              <span className="editorial__chip editorial__chip--bottom" aria-hidden="true">Envío sin costo</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mixes Section */}
      <section className="mixes section" ref={addSectionRef}>
        <div className="container">
          <h2 className="section-title">Mixes de frutos secos para cada momento</h2>
          <p className="section-subtitle">Comprá Mix Premium, Mix Completo, Mix Intermedio y otras combinaciones online.</p>
          {loading ? (
            <Spinner />
          ) : (
            <div className="mixes__grid">
              {mixProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      <ContactCta ref={addSectionRef} waveColor="var(--color-background)" />

      <section className="testimonials section" ref={addSectionRef}>
        <div className="container">
          <div className="testimonials__header">
            <div className="testimonials__heading">
              <span className="testimonials__eyebrow">Lo que dicen nuestros clientes</span>
              <h2 className="section-title">Opiniones sobre nuestros frutos secos y mixes</h2>
              <p className="section-subtitle">Testimonios de quienes ya probaron nuestros productos.</p>
            </div>
            <div className="testimonials__rating" aria-label={`Calificación promedio ${AVERAGE_RATING} sobre 5`}>
              <span className="testimonials__rating-score">{AVERAGE_RATING}</span>
              <span className="testimonials__rating-stars" aria-hidden="true">★★★★★</span>
              <span className="testimonials__rating-caption">en Google</span>
            </div>
          </div>

          <MobileSlider gridClass="testimonials-grid" desktopScroll>
            {TESTIMONIALS.map(({ author, text, rating, source }) => (
              <article className="testimonial-card" key={author}>
                <div className="testimonial-card__top">
                  <span className="testimonial-card__stars" aria-label={`${rating} de 5 estrellas`}>
                    {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                  </span>
                  {source && <span className="testimonial-card__source">{source}</span>}
                </div>
                <p className="testimonial-card__text">{text}</p>
                <div className="testimonial-card__footer">
                  <span className="testimonial-card__avatar" aria-hidden="true">{author.charAt(0)}</span>
                  <span className="testimonial-card__meta">
                    <span className="testimonial-card__author">{author}</span>
                  </span>
                </div>
              </article>
            ))}
          </MobileSlider>

          <div className="testimonials__actions">
            <a
              className="btn btn-primary testimonials__cta"
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Dejar una reseña
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            <span className="testimonials__actions-hint">Tu opinión nos ayuda a seguir mejorando.</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
