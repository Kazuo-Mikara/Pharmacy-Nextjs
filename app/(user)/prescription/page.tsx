const page = () => {
    return <main className="flex-grow flex flex-col items-center">
        {/* <!-- Hero Section --> */}
        <section className="w-full bg-surface-container-low py-3xl px-margin-mobile md:px-margin-desktop flex justify-center">
            <div className="max-w-container-max w-full grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
                <div className="md:col-span-6 flex flex-col gap-lg">
                    <h1 className="font-display-lg text-display-lg text-on-surface">Manage Your Prescriptions</h1>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">Securely upload, transfer, or refill your medications with YZL Pharmacy. Fast, reliable, and compliant with all healthcare regulations.</p>
                </div>
                <div className="md:col-span-6 rounded-xl overflow-hidden border border-outline-variant relative h-64 md:h-96">
                    <img className="absolute inset-0 w-full h-full object-cover" data-alt="A clean, modern medical setting featuring a pharmacist securely handling digital prescription records on a sleek tablet device. The lighting is bright and clinical, emphasizing safety, professionalism, and high-tech healthcare management. Soft blues and crisp whites dominate the color palette, reinforcing the YZL Pharmacy brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2QEGDIhVR54LT1TFVqGF3nWBpF8wkA4xsnQPq44dFcEsm12mhF4rbWnYHlFlBDFLh7J4rDgIQUgc5U4FlwTqAm_7RgDS0eFpNDdhhh4K4NHvkwyfJh5lHx7QkJ52h417mVl3WabySWSwlCNRHb9oBVf0amiM7-SFJtP-07Ysw85mTo9hmS0Y03CK2BwLOWKlBqNcD_lXFu1bbubvVm_o7kKgASGrJWUZJDwB4c3aRRE2RTGSVzxXI" />
                </div>
            </div>
        </section>
        {/* <!-- Main Actions Bento Grid --> */}
        <section className="w-full py-2xl px-margin-mobile md:px-margin-desktop flex justify-center">
            <div className="max-w-container-max w-full grid grid-cols-1 md:grid-cols-12 gap-gutter">
                {/* <!-- Upload Card --> */}
                <div className="md:col-span-4 bg-surface rounded-xl border border-outline-variant p-xl flex flex-col gap-lg hover:border-primary transition-colors duration-200 shadow-[0px_4px_12px_rgba(15,76,129,0.08)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-lg opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="material-symbols-outlined text-[100px] text-primary">upload_file</span>
                    </div>
                    <div className="flex items-center gap-sm">
                        <div className="bg-primary-container text-on-primary-container p-sm rounded-lg flex items-center justify-center">
                            <span className="material-symbols-outlined">upload_file</span>
                        </div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">Upload Prescription</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant flex-grow z-10 relative">Snap a photo or upload a PDF of your paper prescription from your doctor.</p>
                    <button className="bg-primary text-on-primary font-label-md text-label-md py-md px-lg rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors w-full z-10 relative">
                        Upload Now
                    </button>
                </div>
                {/* <!-- Transfer Card --> */}
                <div className="md:col-span-4 bg-surface rounded-xl border border-outline-variant p-xl flex flex-col gap-lg hover:border-primary transition-colors duration-200 shadow-[0px_4px_12px_rgba(15,76,129,0.08)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-lg opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="material-symbols-outlined text-[100px] text-primary">move_up</span>
                    </div>
                    <div className="flex items-center gap-sm">
                        <div className="bg-surface-container-high text-on-surface p-sm rounded-lg flex items-center justify-center border border-outline-variant">
                            <span className="material-symbols-outlined">move_up</span>
                        </div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">Transfer</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant flex-grow z-10 relative">Moving from another pharmacy? Provide your details and we'll handle the rest.</p>
                    <button className="bg-transparent border border-primary text-primary font-label-md text-label-md py-md px-lg rounded-full hover:bg-surface-variant transition-colors w-full z-10 relative">
                        Start Transfer
                    </button>
                </div>
                {/* <!-- Refill Card --> */}
                <div className="md:col-span-4 bg-surface rounded-xl border border-outline-variant p-xl flex flex-col gap-lg hover:border-primary transition-colors duration-200 shadow-[0px_4px_12px_rgba(15,76,129,0.08)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-lg opacity-10 group-hover:opacity-20 transition-opacity">
                        <span className="material-symbols-outlined text-[100px] text-primary">autorenew</span>
                    </div>
                    <div className="flex items-center gap-sm">
                        <div className="bg-surface-container-high text-on-surface p-sm rounded-lg flex items-center justify-center border border-outline-variant">
                            <span className="material-symbols-outlined">autorenew</span>
                        </div>
                        <h3 className="font-headline-md text-headline-md text-on-surface">Request Refill</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant flex-grow z-10 relative">Running low? Request a refill for your existing YZL Pharmacy prescriptions.</p>
                    <button className="bg-transparent border border-primary text-primary font-label-md text-label-md py-md px-lg rounded-full hover:bg-surface-variant transition-colors w-full z-10 relative">
                        Request Refill
                    </button>
                </div>
            </div>
        </section>
        {/* <!-- Process Section --> */}
        <section className="w-full bg-surface-container-lowest py-2xl px-margin-mobile md:px-margin-desktop flex justify-center border-t border-b border-outline-variant">
            <div className="max-w-container-max w-full flex flex-col gap-xl">
                <h2 className="font-headline-lg text-headline-lg text-on-surface text-center md:text-left">How It Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-lg relative">
                    {/* <!-- Connecting line for desktop --> */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant -z-10 transform -translate-y-1/2"></div>
                    {/* <!-- Step 1 --> */}
                    <div className="bg-surface p-xl rounded-xl border border-outline-variant flex flex-col items-center text-center gap-md relative z-10 shadow-[0px_4px_12px_rgba(15,76,129,0.08)]">
                        <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-headline-md mb-sm">1</div>
                        <span className="material-symbols-outlined text-primary text-[40px]">fact_check</span>
                        <h4 className="font-label-md text-label-md text-on-surface">Submit Request</h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Upload your prescription or provide transfer details through our secure portal.</p>
                    </div>
                    {/* <!-- Step 2 --> */}
                    <div className="bg-surface p-xl rounded-xl border border-outline-variant flex flex-col items-center text-center gap-md relative z-10 shadow-[0px_4px_12px_rgba(15,76,129,0.08)]">
                        <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-headline-md mb-sm">2</div>
                        <span className="material-symbols-outlined text-primary text-[40px]">local_pharmacy</span>
                        <h4 className="font-label-md text-label-md text-on-surface">Pharmacist Review</h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Our licensed pharmacists meticulously review your prescription for safety and accuracy.</p>
                    </div>
                    {/* <!-- Step 3 --> */}
                    <div className="bg-surface p-xl rounded-xl border border-outline-variant flex flex-col items-center text-center gap-md relative z-10 shadow-[0px_4px_12px_rgba(15,76,129,0.08)]">
                        <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-headline-md mb-sm">3</div>
                        <span className="material-symbols-outlined text-primary text-[40px]">local_shipping</span>
                        <h4 className="font-label-md text-label-md text-on-surface">Secure Delivery</h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">Receive your medication securely delivered to your door in discreet packaging.</p>
                    </div>
                </div>
            </div>
        </section>
        {/* <!-- Trust Section --> */}
        <section className="w-full py-2xl px-margin-mobile md:px-margin-desktop flex justify-center bg-surface">
            <div className="max-w-container-max w-full bg-surface-variant rounded-2xl p-xl md:p-3xl border border-outline-variant grid grid-cols-1 md:grid-cols-2 gap-xl items-center">
                <div className="flex flex-col gap-lg">
                    <div className="inline-flex items-center gap-sm bg-primary-container text-on-primary-container px-md py-xs rounded-full w-fit">
                        <span className="material-symbols-outlined text-sm">verified_user</span>
                        <span className="font-label-md text-label-md">Certified Secure</span>
                    </div>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface">Your Data is Safe With Us</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">YZL Pharmacy adheres to the strictest healthcare data protection standards. We are fully HIPAA compliant and registered with relevant health authorities (NHS/FDA equivalents). Your medical records and personal information are encrypted and handled with the utmost confidentiality.</p>
                    <ul className="flex flex-col gap-md mt-sm">
                        <li className="flex items-start gap-sm">
                            <span className="material-symbols-outlined text-primary">check_circle</span>
                            <span className="font-body-md text-body-md text-on-surface-variant">End-to-end encryption for all uploads.</span>
                        </li>
                        <li className="flex items-start gap-sm">
                            <span className="material-symbols-outlined text-primary">check_circle</span>
                            <span className="font-body-md text-body-md text-on-surface-variant">Reviewed only by licensed professionals.</span>
                        </li>
                        <li className="flex items-start gap-sm">
                            <span className="material-symbols-outlined text-primary">check_circle</span>
                            <span className="font-body-md text-body-md text-on-surface-variant">Strict compliance with privacy regulations.</span>
                        </li>
                    </ul>
                </div>
                <div className="rounded-xl overflow-hidden border border-outline-variant h-full min-h-[300px] relative">
                    <img className="absolute inset-0 w-full h-full object-cover" data-alt="A close-up shot of a secure, digital lock icon glowing softly on a computer screen displaying blurred medical data in the background. The lighting is cool, clinical blue, emphasizing cybersecurity, trust, and HIPAA compliance within a professional medical environment." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxTOycuZXjRUoCqyHhr7q43Co5vk2F7M5OcX9H3puqy69JMdFyDbsaqINM2fOH4uki3PAoilNdaP_264mctMNsYBbOIv2Ig7qRbvZpskK7Aa7HCxo_o_fjDAz-n_LodZ2-lwmcst5_rJ5KCZ6ymSUIa2INtOYbhNeY5p2F7xFJJhrVWqW0mPm7hFAgyC7_y0AasVAmqxy66t0TGUn2I_oSJ_OHtgzhwBPSwp1_9241DQbDLeZmgKXT" />
                </div>
            </div>
        </section>
    </main>
}

export default page;