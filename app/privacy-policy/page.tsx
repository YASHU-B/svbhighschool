import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] p-8 md:p-16 shadow-xl border border-slate-100">
          <h1 className="text-4xl font-black text-slate-900 mb-8">Privacy Policy</h1>
          <p className="text-slate-500 mb-8 italic">Last Updated: May 6, 2026</p>

          <div className="space-y-8 text-slate-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Introduction</h2>
              <p>
                Welcome to Sri Viswa Bharathi High School. We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Information We Collect</h2>
              <p>
                We may collect personal information that you provide voluntarily through our admission forms, contact forms, or newsletter subscriptions. This may include:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Student and parent names</li>
                <li>Contact information (email, phone number)</li>
                <li>Educational background</li>
                <li>Mailing address</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. How We Use Your Information</h2>
              <p>
                The information we collect is used solely for school-related purposes, including:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Processing admission applications</li>
                <li>Responding to inquiries</li>
                <li>Providing updates on school events and policies</li>
                <li>Improving our website experience</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Data Security</h2>
              <p>
                We implement robust security measures to protect your personal data from unauthorized access, alteration, or disclosure. However, please note that no method of transmission over the internet is 100% secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="mt-4 font-bold text-primary-blue">
                Sri Viswa Bharathi High School<br />
                Prakasam Rd, Nagari, AP 517590<br />
                Phone: 09441135330
              </p>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
