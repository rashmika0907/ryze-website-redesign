import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PricingPage() {
  return (
    <>
      <Header />

      <main className="bg-[#FAFAFA] min-h-screen py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-semibold text-gray-900">
            Pricing
          </h1>

          <p className="mt-4 text-gray-700">
            Simple pricing that grows with your team.
          </p>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Starter */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900">
                Starter
              </h3>

              <p className="mt-4 text-3xl font-semibold text-gray-900">
                $29
              </p>

              <a
                href="/?demo=true"
                className="mt-6 block w-full text-center py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium transition"
              >
                Get started
              </a>
            </div>

            {/* Pro */}
            <div className="bg-white rounded-2xl p-8 shadow-md border">
              <h3 className="text-lg font-semibold text-gray-900">
                Pro
              </h3>

              <p className="mt-4 text-3xl font-semibold text-gray-900">
                $79
              </p>

              <a
                href="/?demo=true"
                className="mt-6 block w-full text-center py-3 rounded-xl bg-[#F5E9A6] hover:bg-[#EEDC82] text-gray-900 font-medium transition"
              >
                Book demo
              </a>
            </div>

            {/* Enterprise */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border">
              <h3 className="text-lg font-semibold text-gray-900">
                Enterprise
              </h3>

              <p className="mt-4 text-3xl font-semibold text-gray-900">
                Custom
              </p>

              <a
                href="/?demo=true"
                className="mt-6 block w-full text-center py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium transition"
              >
                Contact sales
              </a>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
