import { Link } from "react-router";

function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold text-gray-800 mb-2">
          {product.name}
        </h2>

        <p className="text-gray-600 mb-4">
          {product.description}
        </p>

        <p className="text-blue-600 font-bold text-lg mb-4">
          ${product.price}
        </p>

        <Link
          to={`/products/${product.id}`}
          className="block text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}

export default ProductCard;