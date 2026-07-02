export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-heading text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-charcoal-300">
          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you contact us, book a session, or fill out a form. This may include:</p>
            <ul className="list-disc list-inside space-y-2 mt-3">
              <li>Name and contact information (email, phone number)</li>
              <li>Session preferences and requirements</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Photographs and images from your sessions</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-2 mt-3">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send you technical notices, updates, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Communicate with you about products, services, and events</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">3. Information Sharing</h2>
            <p>We do not share your personal information with third parties except:</p>
            <ul className="list-disc list-inside space-y-2 mt-3">
              <li>With your consent</li>
              <li>To comply with legal obligations</li>
              <li>To protect our rights and safety</li>
              <li>With service providers who assist us in our operations</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">4. Data Security</h2>
            <p>We take reasonable measures to help protect your personal information from loss, theft, misuse, unauthorized access, disclosure, alteration, and destruction. However, no security system is impenetrable.</p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">5. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-2 mt-3">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Object to processing of your information</li>
              <li>Data portability</li>
            </ul>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">6. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at:</p>
            <p className="mt-3">Email: hello@photographystudio.in<br />Phone: +91 98765 43210</p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-white mt-8 mb-4">7. Changes to This Policy</h2>
            <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.</p>
            <p className="mt-3 text-sm text-charcoal-400">Last updated: January 2026</p>
          </section>
        </div>
      </div>
    </div>
  );
}
