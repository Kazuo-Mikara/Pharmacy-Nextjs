const page = () => {
    return <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-xl md:py-2xl flex flex-col gap-2xl">
        {/* <!-- Hero Section --> */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-6 flex flex-col gap-lg">
                <span className="text-primary font-label-md text-label-md uppercase tracking-wider">Health Library</span>
                <h1 className="text-display-lg font-display-lg text-on-background">Empowering Your Health Journey.</h1>
                <p className="text-body-lg font-body-lg text-on-surface-variant">Access trusted, clinical advice from our team of professional pharmacists. Find resources on managing conditions, improving wellness, and understanding your medications.</p>
                <div className="flex gap-sm">
                    <button className="bg-primary text-on-primary font-label-md text-label-md py-3 px-6 rounded-lg hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-2">
                        <span className="material-symbols-outlined">chat</span>
                        Talk to a Pharmacist
                    </button>
                    <button className="bg-transparent border border-primary text-primary font-label-md text-label-md py-3 px-6 rounded-lg hover:bg-surface-variant transition-colors">
                        Browse Topics
                    </button>
                </div>
            </div>
            <div className="md:col-span-6 h-64 md:h-96 rounded-xl overflow-hidden border border-outline-variant">
                <img className="w-full h-full object-cover" data-alt="A brightly lit, modern clinical pharmacy setting. A professional pharmacist in a crisp white coat is engaged in a focused, empathetic consultation with a patient across a clean white counter. The background is slightly out of focus, showing neatly organized shelves of medication. The lighting is high-key, clean, and cool, conveying trust, safety, and medical authority. Corporate modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTwPMzzFRVZtTm8tamugeq2LwiItBLQ2nSP5SZOgynYmBFc75wX6JrbvHUUCJ743NEEwoxnXwFbCpwJBoVchPDhQhI9PWp1AJZ5E5_GlE2RxmpBiVdGp9IpPjChxqUzJccepWRsgvwUK_t91PREJfUnRwOl7TwkkbHYMR-ZTHiebKf-VpvJAtjOnmxzINSHpk8NFm9zliLtB5RfPA4z5AWquiJ3NJ3Bv_F2tswHH4BxWqKC_V_NzNv" />
            </div>
        </section>
        {/* <!-- Categories Bento Grid --> */}
        <section className="flex flex-col gap-lg">
            <div className="flex justify-between items-end">
                <h2 className="text-headline-lg font-headline-lg text-on-background">Health Categories</h2>
                <a className="text-primary font-label-md text-label-md hover:underline flex items-center gap-1" href="#">View All <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-sm md:gap-gutter auto-rows-[160px]">
                {/* <!-- Diabetes --> */}
                <div className="md:col-span-4 row-span-2 relative rounded-xl overflow-hidden group cursor-pointer border border-outline-variant hover:border-primary transition-colors">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" data-alt="A close-up, high-quality medical photograph of a modern digital blood glucose monitor resting on a clean, light gray clinical surface. Soft, professional lighting highlights the precise medical equipment. The color palette features whites, light grays, and subtle professional blue accents. Corporate medical aesthetic." style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBRoNqCYBVFCz4gfqeyur_RHrJUZIqCadwiA0bQzAhy7pD5t54MZjZlkZUEYxgePReucb-NEs4RiuUo-mBHXAsbA9lwuJVq9ZuGwxYd734OyrS6nDyfIlhV0Jc5Gfh0w0E-AJx3RjcUizS8vr5vepN1F3LzwnV3WlwHsbwCKtr11W9uaVPS6OPJXmj-Nd_c7s9ji8Qg_jzMsWt6dZvB7vop2yaRyhDetyGr56UaJakS_HUpn8t9qYBs")' }}></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-lg w-full">
                        <h3 className="text-on-primary text-headline-md font-headline-md mb-xs">Diabetes Management</h3>
                        <p className="text-surface-variant font-body-sm text-body-sm line-clamp-2">Understanding blood sugar, diet plans, and medication management.</p>
                    </div>
                </div>
                {/* <!-- Heart Health --> */}
                <div className="md:col-span-4 row-span-1 bg-surface-container-low rounded-xl p-md border border-outline-variant flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">favorite</span>
                        <span className="bg-surface-variant text-on-surface-variant font-label-md text-xs px-2 py-1 rounded-full">32 Articles</span>
                    </div>
                    <div>
                        <h3 className="text-on-background text-label-md font-label-md mb-1">Heart Health</h3>
                        <p className="text-on-surface-variant font-body-sm text-body-sm">Blood pressure &amp; cardiovascular care.</p>
                    </div>
                </div>
                {/* <!-- Mental Wellbeing --> */}
                <div className="md:col-span-4 row-span-1 bg-surface-container-low rounded-xl p-md border border-outline-variant flex flex-col justify-between hover:border-primary transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start">
                        <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">psychology</span>
                        <span className="bg-surface-variant text-on-surface-variant font-label-md text-xs px-2 py-1 rounded-full">18 Articles</span>
                    </div>
                    <div>
                        <h3 className="text-on-background text-label-md font-label-md mb-1">Mental Wellbeing</h3>
                        <p className="text-on-surface-variant font-body-sm text-body-sm">Stress management and mental health support.</p>
                    </div>
                </div>
                {/* <!-- Nutrition --> */}
                <div className="md:col-span-8 row-span-1 relative rounded-xl overflow-hidden group cursor-pointer border border-outline-variant hover:border-primary transition-colors">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" data-alt="A top-down view of a highly organized, clinical-style layout of essential vitamins and supplements alongside fresh, vibrant green vegetables on a pristine white background. The lighting is flat, bright, and analytical, emphasizing health, purity, and scientific nutrition. High-key modern medical style." style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAsyo7yDDuwu40M0-pSTzaay4fRg_OIJ4PmI1K94-3Qll8WhwneCjXTgYDvXi8Njdzu2N0KqFpt-1COm1JJFjdwHJKHwejRV52hBtlE3bq04xQtHcPaf0ZI6l7qZYFVTi5adR8xih6GSbkmkQguLtbhDJzsDsHK-B8wqZsrpiXQN52KLOZLl1WMxVeCRsAwytXCZuK0wK2d6wySZ6A-M1G39TDO6aMW0PhZ4Z1vstFo8CIrUMpl2q9z")' }}></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
                    <div className="absolute top-1/2 -translate-y-1/2 left-0 p-lg w-2/3">
                        <h3 className="text-on-primary text-headline-md font-headline-md mb-xs">Diet &amp; Nutrition</h3>
                        <p className="text-surface-variant font-body-md text-body-md">Vitamins, supplements, and dietary advice for optimal health.</p>
                    </div>
                </div>
            </div>
        </section>
    </main>
}

export default page;