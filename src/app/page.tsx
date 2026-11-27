import Header from '../components/Header';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Process from '../components/sections/Process';
import Showcase from '../components/sections/Showcase';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import BlogSection from '../components/sections/BlogSection';
import EndCTA from '../components/sections/EndCTA';

export default function Home() {
    return (
        <main>
            {/* Background Grid Lines */}
            <div className="grid-bg">
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
                <div className="grid-line" />
            </div>

            <Header />
            <section id="hero"><Hero /></section>
            <section id="about"><About /></section>
            <section id="process"><Process /></section>
            <section id="showcase"><Showcase /></section>
            <Testimonials />
            <FAQ />
            <BlogSection />
            <EndCTA />
        </main>
    );
}
