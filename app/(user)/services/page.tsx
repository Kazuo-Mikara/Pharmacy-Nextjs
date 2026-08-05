const page = () => {
    return <main className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-2xl flex flex-col gap-3xl">
        {/* <!-- Header Section --> */}
        <section className="flex flex-col md:flex-row gap-gutter items-center">
            <div className="w-full md:w-1/2 flex flex-col gap-md">
                <span className="text-primary font-label-md text-label-md uppercase tracking-wider">Professional Care</span>
                <h1 className="font-display-lg text-display-lg text-on-background">Expert Healthcare Services, Tailored for You.</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                    At YZL Pharmacy, we provide more than just medications. Our certified pharmacists offer a range of professional, confidential services to help you manage your health effectively, both in-store and online.
                </p>
                <div className="flex gap-4 mt-sm">
                    <button className="bg-primary text-on-primary font-label-md text-label-md px-xl py-3 rounded-DEFAULT hover:bg-primary/90 transition-colors">
                        Book an Appointment
                    </button>
                    <button className="bg-transparent border border-primary text-primary font-label-md text-label-md px-xl py-3 rounded-DEFAULT hover:bg-primary/5 transition-colors">
                        Contact Pharmacist
                    </button>
                </div>
            </div>
            <div className="w-full md:w-1/2 h-80 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-low flex items-center justify-center relative">
                <img className="object-cover w-full h-full absolute inset-0" data-alt="A clean, brightly lit modern pharmacy consultation room. A professional pharmacist in a crisp white coat is smiling warmly while discussing a health chart with a patient. The room features minimal, clinical decor with soft blue and white tones, conveying trust, medical authority, and safety." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8TPUzRgw0c63V7eUAv6iWF8RaX9WKVq_2Ec9h9tA0afWDIHxCq3KNSgpsAWLq8aqvj6JUrnkLfzRVVND3AOQTFo8mlZqfQCxDpf-FR4ApbnAhpSSXlL2fptKVeA-r1xLyn0Yh3tGoOxYuP-UzISbZYo7M8mn9TY-z-YB1AW7S9n1TlVh1RvdZOTo5eEoo6Cvrk0Caul8w_co95owvU3IXhVpAUiBhdbivm5v0lwOa0mqGsRgPe9cd" />
            </div>
        </section>
        {/* <!-- Services Grid (Bento Style) --> */}
        <section className="flex flex-col gap-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
                {/* <!-- Service 1: Large Card --> */}
                <div className="md:col-span-8 border border-outline-variant rounded-xl p-xl bg-surface hover:border-primary/50 transition-colors group relative overflow-hidden flex flex-col md:flex-row gap-lg items-start">
                    <div className="absolute right-0 bottom-0 opacity-5 w-64 h-64 -mb-16 -mr-16 pointer-events-none">
                        <span className="material-symbols-outlined text-[256px]">local_pharmacy</span>
                    </div>
                    <div className="bg-primary-container text-on-primary-container p-4 rounded-xl shrink-0 z-10">
                        <span className="material-symbols-outlined text-[32px]">prescriptions</span>
                    </div>
                    <div className="flex flex-col gap-sm z-10 w-full">
                        <h3 className="font-headline-md text-headline-md text-on-background">Prescription Collection &amp; Delivery</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant flex-grow">
                            Manage your repeat prescriptions effortlessly. Nominate YZL Pharmacy, and we will collect your prescription from your GP and prepare it for easy in-store pickup or secure home delivery.
                        </p>
                        <div className="flex items-center justify-between mt-4">
                            <span className="bg-secondary/10 text-secondary font-label-md text-label-md px-3 py-1 rounded-full">Available Online</span>
                            <button className="text-primary font-label-md text-label-md flex items-center gap-xs hover:underline transition-colors">
                                Manage Prescriptions <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
                {/* <!-- Service 2: Standard Card --> */}
                <div className="md:col-span-4 border border-outline-variant rounded-xl p-xl bg-surface hover:border-primary/50 transition-colors flex flex-col gap-sm">
                    <div className="bg-secondary-container text-on-secondary-container p-3 rounded-lg w-max mb-2">
                        <span className="material-symbols-outlined text-[24px]">vaccines</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-background">Flu Vaccinations</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow">
                        Protect yourself and your family. We offer private and NHS flu jabs administered by trained professionals in our private consultation rooms.
                    </p>
                    <button className="bg-transparent border border-outline text-on-surface font-label-md text-label-md px-4 py-2 rounded-DEFAULT mt-auto w-full hover:border-primary hover:bg-primary/5 transition-colors">
                        Book Now
                    </button>
                </div>
                {/* <!-- Service 3: Standard Card --> */}
                <div className="md:col-span-4 border border-outline-variant rounded-xl p-xl bg-surface hover:border-primary/50 transition-colors flex flex-col gap-sm">
                    <div className="bg-error-container text-on-error-container p-3 rounded-lg w-max mb-2">
                        <span className="material-symbols-outlined text-[24px]">monitor_heart</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-background">Health Checks</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow">
                        Comprehensive health screening including blood pressure, blood glucose, and cholesterol testing. Walk-ins welcome subject to availability.
                    </p>
                    <button className="bg-transparent border border-outline text-on-surface font-label-md text-label-md px-4 py-2 rounded-DEFAULT mt-auto w-full hover:border-primary hover:bg-primary/5 transition-colors">
                        Learn More
                    </button>
                </div>
                {/* <!-- Service 4: Standard Card --> */}
                <div className="md:col-span-4 border border-outline-variant rounded-xl p-xl bg-surface hover:border-primary/50 transition-colors flex flex-col gap-sm">
                    <div className="bg-tertiary-container text-on-tertiary-container p-3 rounded-lg w-max mb-2">
                        <span className="material-symbols-outlined text-[24px]">flight_takeoff</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-background">Travel Clinic</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow">
                        Expert travel health advice, vaccinations, and malaria prevention tailored to your itinerary. Stay safe wherever you go.
                    </p>
                    <button className="bg-transparent border border-outline text-on-surface font-label-md text-label-md px-4 py-2 rounded-DEFAULT mt-auto w-full hover:border-primary hover:bg-primary/5 transition-colors">
                        Book Consultation
                    </button>
                </div>
                {/* <!-- Service 5: Standard Card --> */}
                <div className="md:col-span-4 border border-outline-variant rounded-xl p-xl bg-surface hover:border-primary/50 transition-colors flex flex-col gap-sm">
                    <div className="bg-surface-variant text-on-surface-variant p-3 rounded-lg w-max mb-2">
                        <span className="material-symbols-outlined text-[24px]">smoke_free</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-on-background">Smoking Cessation</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow">
                        Dedicated support programs, advice, and Nicotine Replacement Therapy options to help you quit smoking for good.
                    </p>
                    <button className="bg-transparent border border-outline text-on-surface font-label-md text-label-md px-4 py-2 rounded-DEFAULT mt-auto w-full hover:border-primary hover:bg-primary/5 transition-colors">
                        Start Program
                    </button>
                </div>
            </div>
        </section>
        {/* <!-- Call to Action Banner --> */}
        <section className="bg-primary-container rounded-xl p-2xl flex flex-col md:flex-row items-center justify-between gap-lg">
            <div className="flex flex-col gap-sm">
                <h3 className="font-headline-lg text-headline-lg text-on-primary-container">Need tailored medical advice?</h3>
                <p className="font-body-lg text-body-lg text-on-primary-container/80">Our clinical team is available for private consultations.</p>
            </div>
            <button className="bg-on-primary-container text-primary-container font-label-md text-label-md px-xl py-3 rounded-DEFAULT whitespace-nowrap hover:bg-on-primary-container/90 transition-colors">
                Find Nearest Clinic
            </button>
        </section>
    </main>
}

export default page;