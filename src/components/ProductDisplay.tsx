

import Button from "./Button";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl?: string;
  inStock: boolean;
}

export interface ProductDisplayProps {
  product: Product;
  showDescription?: boolean;
  showStockStatus?: boolean;
  onAddToCart?: (productId: string) => void;
  children?: React.ReactNode;
}

function ProductDisplay({
  product,
  showDescription = true,
  showStockStatus = true,
  onAddToCart,
  children,
}: ProductDisplayProps) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 max-w-sm mx-auto text-gray-800 border border-gray-100 hover:shadow-lg transition-shadow duration-200">
      {/* Product Image */}
      <div className="mb-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-48 object-cover rounded-md"
        />
      </div>

      {/* Product Info */}
      <div className="flex flex-col gap-1 mb-3">
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-blue-600 font-bold text-lg">${product.price.toFixed(2)}</p>

        {showDescription && (
          <p className="text-sm text-gray-600">{product.description}</p>
        )}

        {showStockStatus && (
          <p
            className={`text-sm font-medium ${
              product.inStock ? "text-green-600" : "text-red-500"
            }`}
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </p>
        )}
      </div>

      {/* Add to Cart Button */}
      {onAddToCart && (
        <div className="mb-3">
          <Button
            text={product.inStock ? "Add to Cart" : "Out of Stock"}
            disabled={!product.inStock}
            onClick={() => onAddToCart(product.id)}
            className={`w-full py-2 rounded-md ${
              product.inStock
                ? "bg-blue-500 hover:bg-blue-600 text-white"
                : "bg-gray-300 text-gray-600 cursor-not-allowed"
            }`}
          />
        </div>
      )}

      {/* Optional Children */}
      <div>{children}</div>
    </div>
  );
}

export default ProductDisplay;