import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

const Materials = () => {
  const { items } = useSelector((state) => state.materials);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Construction Materials</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((mat) => (
          <ProductCard key={mat.id} item={mat} />
        ))}
      </div>
    </div>
  );
};

export default Materials;
