import image_608ed22e8a46a9bc81c7ab450c7677deb5cd1d51 from '../../../assets/608ed22e8a46a9bc81c7ab450c7677deb5cd1d51.png';
import heroVideo from '../../../assets/hero-video.mp4';
import { motion } from 'motion/react';
import { Calendar, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import Footer from './Footer';
import { useLanguage } from '../contexts/LanguageContext';

export default function EmbraceKongo() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header Section */}
      <motion.section
        className="relative py-32 bg-gradient-to-r from-[#FF6700] to-[#FFD200] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <motion.h1
            className="text-6xl md:text-8xl text-white tracking-wider"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {t('embraceKongo.title')}
          </motion.h1>
          <motion.p
            className="mt-4 text-xl md:text-2xl text-white"
            style={{ fontFamily: 'Poppins, sans-serif' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >
            {t('embraceKongo.tagline')}
          </motion.p>
        </div>
      </motion.section>

      {/* Row 1: Initiative Overview + Auto-looping Video */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="space-y-4 text-lg leading-relaxed text-gray-800"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              <p>{t('embraceKongo.intro.p1')}</p>
              <p>{t('embraceKongo.intro.p2')}</p>
              <p>{t('embraceKongo.intro.p3')}</p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <video
                src={heroVideo}
                autoPlay
                muted
                loop
                playsInline
                aria-label="Embrace Kongo cultural immersion video"
                className="w-full h-auto rounded-2xl shadow-lg block"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Row 2: Embrace Kongo Logo + 2027 Program */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="order-2 lg:order-1 flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ImageWithFallback
                src={image_608ed22e8a46a9bc81c7ab450c7677deb5cd1d51}
                alt="Embrace Kongo official logo"
                className="w-full max-w-xs sm:max-w-sm h-auto object-contain rounded-2xl shadow-lg"
              />
            </motion.div>

            <div className="order-1 lg:order-2">
              <h3
                className="text-3xl mb-4"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: '600' }}
              >
                {t('embraceKongo.program.title')}
              </h3>

              <div
                className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-6 text-base font-medium text-[#FF6700]"
                style={{ fontFamily: 'Montserrat, sans-serif' }}
              >
                <span className="inline-flex items-center gap-2">
                  <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('embraceKongo.program.dates')}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('embraceKongo.program.location')}</span>
                </span>
              </div>

              <div
                className="space-y-4 text-lg leading-relaxed text-gray-800"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <p>{t('embraceKongo.program.p1')}</p>
                <p>{t('embraceKongo.program.p2')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p
              className="text-xl mb-8 text-gray-700"
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              {t('embraceKongo.ctaDescription')}
            </p>
            <Button
              asChild
              className="bg-[#FF6700] hover:bg-[#e55a00] text-white font-semibold px-8 py-4 h-auto rounded-lg text-lg transition-all duration-200 transform hover:scale-105"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              <a
                href="https://www.embracekongo.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('embraceKongo.ctaButton')}
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
