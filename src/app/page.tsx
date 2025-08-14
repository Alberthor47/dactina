import Navigation from '@/components/Navigation';
import Landing from '@/components/sections/Landing';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Testimonials from '@/components/sections/Testimonials';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <div className="min-h-screen">
            <Navigation />
            <main>
                <Landing />
                <About />
                <Services />
                <Testimonials />
                {/* <FAQ /> */}
                {/* <Contact /> */}
            </main>
            <Footer />
        </div>
    );
}
