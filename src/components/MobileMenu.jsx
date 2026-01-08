"use client";

export default function MobileMenu({ onClose, onBookDemo }) {
  return (
    <div className="fixed inset-0 bg-white z-50 p-6">
      <div className="flex justify-between items-center mb-10">
        <span className="font-semibold text-lg text-gray-900">Ryze</span>
        <button onClick={onClose}>✕</button>
      </div>

      <div className="flex flex-col gap-6 text-gray-900 text-lg">
        <a href="/#features" onClick={onClose}>Features</a>
        <a href="/pricing" onClick={onClose}>Pricing</a>
        <button
          onClick={() => { onBookDemo(); onClose(); }}
          className="mt-6 px-4 py-3 rounded-xl bg-[#F5E9A6] font-medium"
        >
          Book demo
        </button>
      </div>
    </div>
  );
}
