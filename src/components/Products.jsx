import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../api/productApi";
import { GiShoppingCart } from "react-icons/gi";
import { useStore } from "../context/StoreContext";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { IoEyeSharp } from "react-icons/io5";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { successStyle, errorStyle } from "../utils/toastStyle";

const Products = ({ selectedCategory }) => {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  const { wishlist, toggleWishlist, addToCart, searchTerm, updateCartQuantity, getCartQuantity } = useStore();
  const navigate = useNavigate();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <h1 className="text-center text-3xl text-red-600 font-bold"> Loading.... </h1>
    );
  }

  if (error) {
    return (
      <h1 className="text-center text-3xl text-red-600 font-bold"> Xatolik yuz berdi ! </h1>
    );
  }

  const handleWishlist = (product) => {
    if (!user) {
      toast.error("Wishlist uchun login qiling !", errorStyle);
      return;
    }
    const exists = wishlist.find((item) => item.id === product.id);
    toggleWishlist(product);

  if (exists) {
    toast.error("Wishlistdan olib tashlandi !" , errorStyle);
  } else {
    toast.success("Wishlistga qo'shildi !" , successStyle);
  }
};

  const handleCart = (product) => {
    if (!user) {
      toast.error("Xarid qilish uchun login qiling !" , errorStyle);
      return;
    }

      const quantity = getCartQuantity(product.id);

        if(quantity === 0) {
          toast.error(`Mahsulot sonini kiriting !` , errorStyle );
          return;
        }

        addToCart({
          ...product,
          quantity,
        });

  toast.success(`${quantity} ta mahsulot savatchaga qo'shildi !` , successStyle);
};

const increaseQuantity = (product) => {
  if (!user) {
    toast.error("Xarid qilish uchun login qiling !", errorStyle);
    return;
  }

  const current = getCartQuantity(product.id);
  const newQuantity = current + 1;

  updateCartQuantity(product, newQuantity);

  if (current === 0) {
    toast.success("Mahsulot savatchaga qo'shildi !", successStyle);
  } else {
    toast.success(`Mahsulot soni ${newQuantity} taga oshirildi !`, successStyle);
  }
};

const decreaseQuantity = (product) => {
  if (!user) {
    toast.error("Xarid qilish uchun login qiling !", errorStyle);
    return;
  }

  const current = getCartQuantity(product.id);
    if (current <= 0) return;

    const newQuantity = current - 1;
      updateCartQuantity(product, newQuantity);

  if (newQuantity === 0) {
    toast.error("Mahsulot savatchadan olib tashlandi !", errorStyle);
  } else {
    toast.error(`Mahsulot soni ${newQuantity} taga kamaytirildi !`, errorStyle);
  }
};

    const filteredProducts = products.filter((product) => {
    const matchSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = selectedCategory === "0" ? true : Number(product.categoryId) === Number(selectedCategory);
    return matchSearch && matchCategory;
  });

  return (
    <section className="w-full mx-auto py-10 px-4">
      <h2 className="text-4xl font-bold mb-10 text-center"> Products </h2>

      <div className="flex flex-wrap gap-8 justify-center">
        {filteredProducts.length === 0 ? (
          <h1 className="text-center text-3xl text-red-600 font-bold"> Mahsulot topilmadi !</h1>
          ) : (
          filteredProducts.map((product) => (
          <div key={product.id} className="bg-black rounded-3xl w-[500px]">
            <img src={product?.image} alt={product.title} className="w-[80%] h-68 object-cover m-auto mt-7" />

            <div className="p-4">
              <h3 className="text-white font-bold text-lg mb-2 pl-5"> {product.title} </h3>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-green-600 font-bold text-xl w-[200px] pl-5"> {product.price.toLocaleString()} so'm  </span>
                {product.oldPrice && (
                  <span className="text-gray-500 line-through"> {product.oldPrice.toLocaleString()} so'm </span>
                )}

            <div className="flex gap-3">
              <button onClick={() => handleWishlist(product)}>
                {wishlist.find((item) => item.id === product.id) ? (<FaHeart className="text-red-600 text-3xl" />) : (<FaRegHeart className="text-white text-3xl" />)}
              </button>

              <button className="text-white text-3xl hover:text-red-600 transition" onClick={() => {
                navigate(`/products/${product.id}`)}}> <IoEyeSharp /> 
              </button>
            </div>
          </div>
        </div>

      <div className="flex items-center justify-between px-5 mt-3">
        <p className="text-yellow-500 font-bold"> Rating: ⭐ {product.rating} </p>
        {getCartQuantity(product.id) === 0 ? (
          <button onClick={() => increaseQuantity(product)} className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 transition"> Add </button>
        ) : (
        <div className="flex items-center gap-3">
          <button onClick={() => decreaseQuantity(product)} className="w-8 h-8 rounded-full bg-red-600 text-white font-bold"> - </button>
          <span className="text-xl font-bold text-white"> {getCartQuantity(product.id)} </span>
          <button onClick={() => increaseQuantity(product)} className="w-8 h-8 rounded-full bg-green-600 text-white font-bold"> + </button>
        </div>
        )}
    </div>
    </div>
   </div>
    )))}
 </div>
</section>  
  );
};
export default Products;