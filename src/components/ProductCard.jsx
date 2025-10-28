const ProductCard = ({ item }) => {
  return (
    <div className="border rounded-lg shadow-md hover:shadow-xl p-4 transition">
      <img
        src={item.image}
        alt={item.name}
        className="w-full h-48 object-cover rounded-md mb-4"
      />
      <h2 className="text-xl font-semibold">{item.name}</h2>
      <p className="text-gray-600 text-sm mt-1">{item.description}</p>
      <p className="mt-2 font-bold text-green-700">
        ₹{item.price} <span className="text-sm text-gray-500">{item.unit}</span>
      </p>
    </div>
  );
};

export default ProductCard;
