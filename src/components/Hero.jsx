import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

export default function Hero() {
  const heroSlides = [
    {
      id: 'stake',
      eyebrow: 'AK Token',
      title: 'Stake AK Tokens, profit sharing.',
      highlight: '100%',
      descriptionPrimary: 'Stake AK Token to receive profit dividends.',
      descriptionSecondary: 'Full transparency with platform data, easily accessible dashboard.',
      cta: 'Stake Now'
    },
    {
      id: 'bot',
      eyebrow: 'AKPoker Bot',
      title: 'Easy star, Big gain',
      prefixBar: true,
      descriptionPrimary: '1 billion active users  •  22 million groups',
      descriptionSecondary: 'Use the AKPoker Bot to earn money.',
      cta: 'Learn more'
    },
    {
      id: 'security',
      eyebrow: 'AK Poker',
      title: 'Security, Fairness, Transparency',
      descriptionPrimary:
        'Combining blockchain, cryptography, and mathematics, verification does not require centralized institutions.',
      descriptionSecondary:
        'Private games, Cash games, Tournaments – we have it all. Random shuffling, hash-pre-released. Real-time audio and video, ultimate experience.',
      cta: 'Learn About the Game'
    },
    {
      id: 'token',
      eyebrow: '',
      title: 'Ultra-low price AK Token, become a platform shareholder.',
      highlight: '40,000,000 AK Tokens,',
      descriptionPrimary: 'Swap on the official website.',
      descriptionSecondary: '',
      cta: 'Swap Now'
    },
  ]

  return (
    <>
      {/* Background lighting layers */}
      <div className="pointer-events-none absolute inset-0">
        {/* horizontal green wash matching header start */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c4d3f]/70 to-transparent" />
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.35),rgba(16,185,129,0)_70%)] blur-2xl" />
        {/* even stronger green mid‑hero wash */}
        <div className="absolute top-0 left-0 right-0 h-[720px] bg-[radial-gradient(circle_at_40%_0%,rgba(16,185,129,0.50),rgba(0,0,0,0)_35%)]" />
        <div className="absolute -top-24 -right-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(185,28,28,0.22),rgba(185,28,28,0)_70%)] blur-2xl" />
        <div className="absolute right-0 top-0 bottom-0 w-[140px] bg-[linear-gradient(180deg,rgba(127,29,29,0),rgba(127,29,29,0.45),rgba(127,29,29,0))] blur-[1px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.06),rgba(0,0,0,0)_35%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(0,0,0,0),rgba(0,0,0,0.6)_65%)]" />
      </div>

      {/* Hero Swiper Carousel */}
      <section className="pt-28 pb-20 px-4 relative">
        <div className="max-w-7xl mx-auto relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            speed={650}
            className="hero-swiper"
          >
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="grid md:grid-cols-2 gap-12 itemscenter min-h-[560px]">
                  <div>
                    {slide.eyebrow && (
                      <div className="mb-4 text-lg font-semibold text-white/70">{slide.eyebrow}</div>
                    )}

                    <div className="mb-6">
                      {slide.prefixBar && (
                        <div className="mb-4 flex items-center gap-4">
                          <div className="h-[3px] w-[24px] rounded-full bg-cyan-400" />
                        </div>
                      )}
                      <h1 className="text-[56px] md:text-[64px] font-extrabold text-white leading-[1.05] tracking-[-0.02em]">
                        {slide.id === 'security' ? (
                          <>
                            <span className="text-white">Security, Fairness, </span>
                            <span className="bg-gradient-to-r from-[#5fd7ff] via-[#5fe7c0] to-[#66f0a7] bg-clip-text text-transparent">
                              Transparency
                            </span>
                          </>
                        ) : slide.highlight ? (
                          <>
                            {slide.title.split(slide.highlight)[0]}
                            <br />
                            <span className="bg-gradient-to-r from-[#fef4d7] to-[#fff5e4] bg-clip-text text-transparent">
                              {slide.title.split(slide.highlight)[1]}
                            </span>
                          </>
                        ) : (
                          slide.title
                        )}
                      </h1>
                      {slide.highlight && slide.id === 'stake' && (
                        <div className="mt-10 text-[80px] md:text-[96px] font-extrabold leading-none">
                          <span className="bg-gradient-to-r from-[#22c4ff] via-[#3de2ff] to-[#4af8a0] bg-clip-text text-transparent">
                            {slide.highlight}
                          </span>
                        </div>
                      )}
                    </div>

                    {slide.descriptionPrimary && (
                      <p className="mt-6 text-lg text-white/80 max-w-2xl">
                        {slide.descriptionPrimary}
                      </p>
                    )}
                    {slide.descriptionSecondary && (
                      <p className="mt-4 text-lg text-white/70 max-w-2xl whitespace-pre-line">
                        {slide.descriptionSecondary}
                      </p>
                    )}

                    <div className="mt-10">
                      <button className="px-10 py-4 bg-transparent border border-emerald-500/70 textemerald-300 rounded-lg hover:bg-emerald-500 hover:text-[#04130d] transition flex items-center space-x-3 shadow-[0_0_0_1px_rgba(16,185,129,0.15)_inset]">
                        <span>{slide.cta}</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Right side illustration placeholder per slide */}
                  <div className="flex justify-center">
                    <div className="w-[460px] h-[360px] relative">
                      {/* ...illustration layers... */}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  )
}