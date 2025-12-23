import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Philosophy from '@/components/Philosophy';
import SelectedWorks from '@/components/SelectedWorks';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Contact from '@/components/Contact';

export default function Home() {
    return (
        <main className="relative w-full overflow-hidden bg-neutral-950">
            <Hero />
            <Marquee />
            <Philosophy />
            <SelectedWorks />
            <Services />
            <Process />
            <Contact />
        </main>
    );
}
