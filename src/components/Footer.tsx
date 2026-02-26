import { motion } from 'framer-motion';

export function Footer() {
  return (
    <footer className="bg-primary-dark py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center justify-center text-center"
        >
          <a 
            href="http://www.buorre.fi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/40 transition-opacity hover:text-white/60"
          >
            buorre
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
