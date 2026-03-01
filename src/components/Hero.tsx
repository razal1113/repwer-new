import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Linkedin } from 'lucide-react';
import { heroSlides } from '@/data/content';

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => {
      clearInterval(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero-setup.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
        {/* Overlay - Gradient for more depth */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(97, 124, 133, 0.9) 0%, rgba(97, 124, 133, 0.7) 100%)'
          }}
        />
      </motion.div>

      {/* Logo - Top Left */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="absolute left-6 top-6 z-50 md:left-12 md:top-6"
          >
            <img
              src="/images/repower-logo.png"
              alt="rePWER Logo"
              className="h-12 w-auto object-contain md:h-16"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-8 text-center"
        >
          <img
            src="/images/repower-logo.png"
            alt="RE PWER"
            className="mx-auto h-24 w-auto object-contain md:h-32 lg:h-40"
          />
        </motion.div>

        {/* Subheadline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mb-8 text-center"
        >
          <p className="mb-1 text-xs uppercase tracking-wide text-white/90 md:text-sm">
            Proven in fintech and payments
          </p>
          <p className="text-xs uppercase tracking-wide text-white/90 md:text-sm">
            Independent consultant based in Finland
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="mb-16 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="inline-block border border-white px-6 py-2 text-xs font-medium uppercase tracking-nav text-white transition-all duration-300 hover:bg-white hover:text-primary"
          >
            Get in touch
          </a>
          <a
            href="https://www.linkedin.com/in/andreasbjork/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[34px] w-[34px] items-center justify-center border border-white/50 text-white/80 transition-all duration-300 hover:border-white hover:text-white"
            aria-label="Connect on LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>

        {/* Slider */}
        <div className="absolute bottom-20 left-0 right-0 px-4 md:bottom-28">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="mx-auto max-w-2xl text-center"
            >
              {heroSlides[currentSlide].lines.map((line, index) => (
                <p
                  key={index}
                  className="font-serif text-xl font-light uppercase tracking-hero text-white md:text-2xl lg:text-3xl"
                >
                  {line}
                </p>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="mt-6 flex justify-center gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1 transition-all duration-300 ${index === currentSlide
                  ? 'w-6 bg-white'
                  : 'w-1 bg-white/40 hover:bg-white/60'
                  }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
