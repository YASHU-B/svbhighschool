import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-xl border border-slate-100">
          <h1 className="text-4xl font-black text-slate-900 mb-8">Terms of Service</h1>
          <p className="text-slate-500 mb-8 italic">Last Updated: May 6, 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the website of Sri Viswa Bharathi High School, you agree to comply with and be bound by the following terms and conditions. If you do not agree, please do not use this site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Use of Content</h2>
              <p>
                All content on this website, including text, images, logos, and documents, is the property of Sri Viswa Bharathi High School. You may not reproduce, distribute, or use any content for commercial purposes without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Admission Disclaimer</h2>
              <p>
                Submission of an admission form through this website does not guarantee admission. All admissions are subject to school policies, availability, and verification of documents.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. User Conduct</h2>
              <p>
                Users agree not to use the website for any unlawful purposes or to transmit any harmful material. We reserve the right to restrict access to users who violate these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Modifications</h2>
              <p>
                Sri Viswa Bharathi High School reserves the right to modify these terms at any time. Changes will be effective immediately upon posting to the website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Governing Law</h2>
              <p>
                These terms are governed by the laws of India and the state of Andhra Pradesh.
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
