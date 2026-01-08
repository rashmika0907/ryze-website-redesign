export default function Footer() {
  return (
    <footer className="bg-white border-t py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-sm text-gray-700">

        <div>
          <h3 className="font-semibold text-gray-900">Ryze</h3>
          <p className="mt-4">
            Calm, reliable sales workflows built for growing teams.
          </p>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Contact</h4>
          <p>hello@get-ryze.ai</p>
          <p>+1 (555) 123-4567</p>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Links</h4>
          <a href="/pricing">Pricing</a><br />
          <a href="/#features">Features</a>
        </div>

      </div>

      <div className="mt-16 text-center text-xs text-gray-500">
        © 2026 Ryze
      </div>
    </footer>
  );
}
