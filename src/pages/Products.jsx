import products from "../data/Products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">

      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Our Products
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {products.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
            />
          ))}

        </div>

      </div>
    </div>
  );
}

export default Products;