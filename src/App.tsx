import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import AuditSections from '@/components/AuditSections';
import ProcessSections from '@/components/ProcessSections';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import AuditModal from '@/components/AuditModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="min-h-screen bg-ink-950 text-warm-white">
      <Navigation onCTA={openModal} />
      <main>
        <Hero onCTA={openModal} />
        <AuditSections />
        <ProcessSections />
        <FinalCTA onCTA={openModal} />
      </main>
      <Footer />
      <AuditModal open={modalOpen} onClose={closeModal} />
    </div>
  );
}
