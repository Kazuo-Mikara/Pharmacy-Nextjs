import Image from "next/image";

import Header from "@/app/(user)/components/header";
import Footer from "@/app/(user)/components/footer";
export default function Home() {
  return (
    <div className="bg-background text-on-surface">
      <Header />
      <main className="pt-20">
        <section className="relative w-full h-[500px] overflow-hidden bg-surface-container-high">
          {/* Background Image Layer */}

          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              alt="Modern pharmacy interior"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWgP1ktMPumvfGv9bSFv2Dc5AV8aphGAIVa5mQnJEPLg1XUqrIbM-p6w3Vdm7w2MEW21OME2T0KJaxfmtKDbrjkdO_wjVf3zFAvnyNtaNVgnkbXvszBikxwmHgKUYXCVL53U7iGG6q3FxxWQBp2Yamk3FoEJQLUjcsJF85dBMn-jJdo4OHa_gkFfBFRrU3hjdy-giMiTYTFIerB3yZ-BBDeTtbNL5on02cWPruZP_uuALPqQYvfKPvqedAloSSp6O2OkRFtlndYco"
            />

            {/* Gradient overlay matching your design background fade */}

            <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9ff]/95 via-[#f8f9ff]/70 to-transparent"></div>
          </div>

          {/* Content Layer */}

          {/* FIX: We use a hardcoded style fallback for your custom desktop margin to stop the flex collapse */}

          <div
            className="relative z-10 h-full max-w-[1280px] mx-auto flex flex-col justify-center items-start"
            style={{ paddingLeft: "48px", paddingRight: "48px" }}
          >
            <div className="max-w-4xl">
              {/* Title */}

              <h1 className="text-[48px] font-bold text-[#00355f] leading-[56px] tracking-tight mb-4">
                Your Health, Our Priority
              </h1>

              {/* Paragraph */}

              <p className="text-[18px] text-[#42474f] leading-[28px] mb-8">
                As the leading pharmacy in the region, we provide certified
                medical care, swift delivery, and expert pharmaceutical advice
                tailored to your needs.
              </p>

              {/* Button Row */}

              <div className="flex gap-4">
                <button className="bg-[#00355f] text-white px-8 py-4 rounded-lg font-semibold text-[14px] hover:bg-[#0f4c81] transition-all shadow-md cursor-pointer">
                  Shop Prescriptions
                </button>

                <button className="border border-[#00355f] text-[#00355f] px-8 py-4 rounded-lg font-semibold text-[14px] hover:bg-[#eff4ff] transition-all cursor-pointer">
                  Consult a Pharmacist
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-surface-container-lowest py-xl border-b border-outline-variant">
          <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-xl">
            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container">
                  verified_user
                </span>
              </div>

              <div>
                <h3 className="font-label-md text-label-md text-on-surface">
                  Secure Payments
                </h3>

                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Fully encrypted transactions
                </p>
              </div>
            </div>

            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container">
                  local_shipping
                </span>
              </div>

              <div>
                <h3 className="font-label-md text-label-md text-on-surface">
                  Fast Delivery
                </h3>

                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Same-day local fulfillment
                </p>
              </div>
            </div>

            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary-container">
                  support_agent
                </span>
              </div>

              <div>
                <h3 className="font-label-md text-label-md text-on-surface">
                  24/7 Support
                </h3>

                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Expert help anytime
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-3xl px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-xl">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Hot Products
              </h2>

              <p className="font-body-md text-body-md text-on-surface-variant">
                Essential medical supplies currently in high demand.
              </p>
            </div>

            <a
              className="text-primary font-label-md text-label-md flex items-center gap-xs hover:underline"
              href="#"
            >
              View All{" "}
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="group bg-surface-container-lowest border border-outline-variant p-md flex flex-col gap-sm hover:border-primary transition-colors cursor-pointer">
              <div className="relative aspect-square mb-sm bg-surface-container overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-alt="A crisp product shot of a medicine box labeled Vitamin C supplements, set against a clean, light-blue clinical background. The lighting is bright and even, highlighting the professional packaging. The composition is centered and minimalist, adhering to the high-utility medical aesthetic of YZL Pharmacy. Colors are predominantly white and soft blues with professional typography on the packaging."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd5k_rpFYpSV7_3oaEXpS-A4PyQDEOXok84JgeXgJYbw3Asm1xkBIWE01FDiXsXwVYRyg55spoSNqjJxmHn8HMnhluX6JmIUU0sURhBlDaBPX96HMOPl1T0tg_KmuA5wF-4C_NFaQJ08jyR9uPN_lGZiDip32Nng4gbCX7N7Guu94amR5d0vk9oA4YUFKIyocx6H_yR4ILCWVcdnGGHzcsAB3iCLKfwfYjoM7-QtzzdxKmgNn1nmi0zFem9J5RsSoobxwKmDuGIFE"
                />

                <span className="absolute top-2 left-2 bg-secondary text-on-secondary text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">
                  In Stock
                </span>
              </div>

              <span className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider">
                Supplements
              </span>

              <h3 className="font-body-md text-body-md font-bold text-on-surface line-clamp-1">
                Vitamin C 1000mg
              </h3>

              <p className="font-price-lg text-price-lg text-primary">$18.50</p>

              <button className="mt-auto w-full bg-primary text-on-primary py-sm font-label-md text-label-md hover:bg-primary-container transition-all active:scale-95">
                Add to Cart
              </button>
            </div>

            <div className="group bg-surface-container-lowest border border-outline-variant p-md flex flex-col gap-sm hover:border-primary transition-colors cursor-pointer">
              <div className="relative aspect-square mb-sm bg-surface-container overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-alt="A professional close-up photograph of a prescription bottle with a clear label, sitting on a white reflective surface. The background is a soft, out-of-focus pharmacy shelf. The aesthetic is clean and trustworthy, using bright light-mode tones. The image emphasizes safety and pharmaceutical precision, consistent with YZL Pharmacy's brand personality."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZaTfXwLfCN37ZpMUG4_I0iEF78Yc-oqZkSfcvjO9Lm2BEaHf0vYz7dP-8k4SZ3Kocf-TAeMZdOTBWT6YXlzqmjQGntjGhS0RFT3z7oM5UemWcA2V8PE09gD-rPWTSEhpMuMjy-G1nhedKU2gM3autN0WMDXlG8hvIOHbAofuLxyMpRmnZZ5z2iClQxdjhKii_J8FbMyuzcnKi1L_JwH-BZuDWauZDLQF3KcIgdVf1aRT1WXow3LS83g7Ei1vWNY7mfFHZYcoE-04"
                />

                <span className="absolute top-2 left-2 bg-error text-on-error text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">
                  Rx Required
                </span>
              </div>

              <span className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider">
                Antihistamines
              </span>

              <h3 className="font-body-md text-body-md font-bold text-on-surface line-clamp-1">
                Cetirizine Hydrochloride
              </h3>

              <p className="font-price-lg text-price-lg text-primary">$12.99</p>

              <button className="mt-auto w-full border border-primary text-primary py-sm font-label-md text-label-md hover:bg-surface-container-low transition-all active:scale-95">
                Request Refill
              </button>
            </div>

            <div className="group bg-surface-container-lowest border border-outline-variant p-md flex flex-col gap-sm hover:border-primary transition-colors cursor-pointer">
              <div className="relative aspect-square mb-sm bg-surface-container overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-alt="Modern digital thermometer and first aid essentials presented on a sterile white surface. The composition is asymmetric and stylish, utilizing the 12-column grid logic of the UI. Lighting is clinical and sharp, with subtle shadows to define form. The palette consists of crisp whites and corporate blue accents, conveying precision and care."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4-9Wf35IA-nOWJEP3KtAFUBq1s1_4WUUAHVc8Z0ydksrqp4Lpa-j91pZr2Jrna9dlQn5Lx7eKBPl1lGJ7XTRjOhZGGEsHWi2cXpLVfV_5s3DQJ7G0-iFkI4SpjFExAXLAChnSEbGFf8ZbhdEpQMnXUeRI3wC3vIQYMvfiiHZzau8WzwD2rWeXhRQuOtX-2eYhrUDmF9g38Y8Wep8wkaZLEZp4SgRhAUJGhV9tqMrz1ihT3x4nNoSDCJ2LAcUYLwsZQvxTp9aB0bo"
                />

                <span className="absolute top-2 left-2 bg-secondary text-on-secondary text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">
                  Trending
                </span>
              </div>

              <span className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider">
                Diagnostics
              </span>

              <h3 className="font-body-md text-body-md font-bold text-on-surface line-clamp-1">
                Digital Infrared Thermometer
              </h3>

              <p className="font-price-lg text-price-lg text-primary">$45.00</p>

              <button className="mt-auto w-full bg-primary text-on-primary py-sm font-label-md text-label-md hover:bg-primary-container transition-all active:scale-95">
                Add to Cart
              </button>
            </div>

            <div className="group bg-surface-container-lowest border border-outline-variant p-md flex flex-col gap-sm hover:border-primary transition-colors cursor-pointer">
              <div className="relative aspect-square mb-sm bg-surface-container overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-alt="Pack of high-quality surgical masks displayed in a clean, minimalist setting. The background is a soft neutral grey, emphasizing the professional-grade medical equipment. The lighting is bright and clear, avoiding any cluttered look. The overall mood is focused on hygiene and protection, perfectly aligned with a professional healthcare provider brand."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5mUMw_qeT0Ey4u4caeR9kf2e_se6xjVLtx4yabNd-dIAIHLnKG18Zsul4qWIGK-rVaZft-0wo04iy149olFeySvQfFc1CxMd4igRwMyCtVh-dbxEBJjXNIUM9ygje2xXmXBulEu9RotFPnJcsq8Zhq-lWtjklfXVn1ZkJ_0W2NVXL6pQayfI2jt0AWN4Rm3sa56x9Mb3L2qBtB2AM_sSyaZG9ZnkPHBPlGXf3YP3c5Z9sH346ydkcYzxDtDm-FRb2V1sE7vwPW0w"
                />
              </div>

              <span className="font-label-md text-[12px] text-on-surface-variant uppercase tracking-wider">
                Hygiene
              </span>

              <h3 className="font-body-md text-body-md font-bold text-on-surface line-clamp-1">
                3-Ply Surgical Masks (50pk)
              </h3>

              <p className="font-price-lg text-price-lg text-primary">$15.75</p>

              <button className="mt-auto w-full bg-primary text-on-primary py-sm font-label-md text-label-md hover:bg-primary-container transition-all active:scale-95">
                Add to Cart
              </button>
            </div>
          </div>
        </section>

        <section className="py-3xl bg-surface-container-low px-margin-desktop">
          <div className="max-w-container-max mx-auto">
            <div className="mb-xl">
              <h2 className="font-headline-lg text-headline-lg text-primary">
                Health Trends
              </h2>

              <p className="font-body-md text-body-md text-on-surface-variant">
                Stay updated with the latest in healthcare and wellness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[600px]">
              <div className="md:col-span-8 relative rounded-xl overflow-hidden group cursor-pointer border border-outline-variant">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="A serene image of a woman receiving professional health advice from a pharmacist in a modern, brightly lit consultation room. The environment is clean and professional, featuring a minimalist desk with medical charts. The color palette is calming with whites and soft blue accents. The lighting is airy and high-key, emphasizing a clinical yet compassionate healthcare experience."
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBD2Ht1rwpvPJ-cYCl384tG4wE6ZOJKXUfFOCCkZ1k-7rsq-0QL47y8dqrtQzjhoVWVBwwt9hSDmGwvIL3EY-QAtNRrcrCq2kQql6bBzIYDsOuX2MqGKMSUieWc5NLQ5ZvEAShImTKfjICfWqGY80HmqOXJ_eI_2cqlsUfvjr1LbfrJSobdR2yOHZvAFqEt2dMVCBvWVtVhO9dHtQfGnOJvXlpfnn_rUkzYTPtS_UErIqVO_HSWf1k-m4pDAK9gRBpg3a38vRhvY0k"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-xl">
                  <span className="bg-secondary text-on-secondary px-3 py-1 rounded-full text-[12px] w-fit mb-sm font-bold">
                    CARE SERVICES
                  </span>

                  <h3 className="font-display-lg text-headline-lg text-on-primary mb-sm">
                    Book Your Private Health Consultation
                  </h3>

                  <p className="font-body-md text-on-primary/80 max-w-4xl mb-md">
                    Our expert pharmacists are now available for one-on-one
                    sessions to discuss medications, wellness goals, and general
                    health concerns.
                  </p>

                  <button className="bg-surface text-primary px-xl py-md rounded-lg font-label-md text-label-md w-fit hover:bg-primary-container hover:text-on-primary-container transition-all">
                    Schedule Appointment
                  </button>
                </div>
              </div>

              <div className="md:col-span-4 bg-primary rounded-xl p-xl flex flex-col justify-between border border-primary-container">
                <div>
                  <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-md">
                    medication
                  </span>

                  <h3 className="font-headline-md text-on-primary mb-sm">
                    Prescription Auto-Refill
                  </h3>

                  <p className="font-body-md text-on-primary-container mb-md">
                    Never run out of your essential medications. Join our
                    auto-refill program for stress-free healthcare management.
                  </p>
                </div>

                <button className="flex items-center gap-xs text-secondary-fixed font-label-md text-label-md hover:underline">
                  Learn How It Works{" "}
                  <span className="material-symbols-outlined text-sm">
                    arrow_outward
                  </span>
                </button>
              </div>

              <div className="md:col-span-4 md:row-start-2 bg-surface-container-highest rounded-xl p-xl flex flex-col justify-between border border-outline-variant">
                <div>
                  <h3 className="font-headline-md text-primary mb-sm">
                    Wellness Kits
                  </h3>

                  <p className="font-body-md text-on-surface-variant">
                    Curated kits for immunity, sleep, and daily energy.
                  </p>
                </div>

                <div className="flex -space-x-4 mb-md">
                  <img
                    alt="Supplements"
                    className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLf4LaYHv9mOPOdBfPuicZJQWke2oYwtur7FzA1jPiXeYnVzaRL0XqBeUFKlRJGHkyg_23-J_FBtX0kZH82eckOCC1SV9Vd9HBCyLydtqODqq5uWN-kPYccmMqfmv6oFFPYfLSRpRnY_tqiXOXefAyWWHVCcFGaLoVPK4XSlMhX9vEQwNWbr5PyBsi_IfPVjxJnMkcJTd9ObEzq0_lW0TqD-mnyyEESsD5b4Cvali5SbXWf-TNVU6ASMq-u-9k_0qfUHHxRYZMcz4"
                  />

                  <img
                    alt="Supplements"
                    className="w-12 h-12 rounded-full border-2 border-surface object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Y6-LDz7IMfI4FcuMiNswc4O0PxGddl9U65ESGzC0PQDYOmr03W0FtCH1ri5-IiU2u9AVPjURGg9J_JDbScPQK-3SdDsW9wSNRsNshdJHwKgxNOJkoEVQK5LwA9T99mwn-o8qPXhxEXGNZNxUTT2nIIS0A5OYNUU3XAnE5rQBjPL5wOC6PRSNZ8_fPWA6rIhcKBAX2OWtj_V3XNLBTP2mEi80SrVlkZCfp__rwO32ZNLQpeFOzL9g3_dOp_ekPSjDgPOr5SrjV8M"
                  />

                  <div className="w-12 h-12 rounded-full border-2 border-surface bg-primary-fixed flex items-center justify-center text-primary font-bold text-xs">
                    +3
                  </div>
                </div>

                <a
                  className="text-primary font-label-md text-label-md hover:underline"
                  href="#"
                >
                  Browse Collections
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
