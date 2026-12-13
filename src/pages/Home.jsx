import { Link } from "react-router";
function Home() {
  return (
    <main className="bg-gray-50 min-h-screen">
      <section className="max-w-7xl mx-auto px-7 py-24">
        <div className="max-w-7xl">
          <p className="text-blue-600 font-semibold md-4">
            Welcome to Shop zone
          </p>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Discover your <span className="text-blue-600"> Favorite Products</span>

          </h1>
          <p className="text-gray-600 text-lg mb-8"> Find Amazing products at the best prices.
            Shop easily and  enjoy a wonderful experience
          </p>
          <link to = "/products"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          ></link>
        </div>
      </section>
     {/* Features Section */}
<section className="max-w-7xl mx-auto px-6 pb-20">

  <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">
    Why Choose Us?
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    {/* First Card */}
    <div className="bg-white p-8 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3">
        Quality Products
      </h3>

      <p className="text-gray-600">
        We offer high-quality products for everyone.
      </p>
    </div>

    {/* Second Card */}
    <div className="bg-white p-8 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3">
        Best Prices
      </h3>

      <p className="text-gray-600">
        Enjoy great products at affordable prices.
      </p>
    </div>

    {/* Third Card */}
    <div className="bg-white p-8 rounded-xl shadow-sm">
      <h3 className="text-xl font-bold mb-3">
        Easy Shopping
      </h3>

      <p className="text-gray-600">
        Shopping online has never been easier.
      </p>
    </div>

  </div>

</section>
    </main>
  )
}
export default Home;