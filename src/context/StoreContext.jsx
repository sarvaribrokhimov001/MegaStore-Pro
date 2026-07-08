import { createContext, useContext, useEffect, useState } from "react";

const StoreContext = createContext();

export const StoreProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
  });

  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  const [orderedProducts, setOrderedProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("orderedProducts")) || [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("orderedProducts", JSON.stringify(orderedProducts));
  }, [orderedProducts]);

  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);

    if (exists) {
      setWishlist(wishlist.filter((item) => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

  if (exists) {
    setCart(cart.map((item) => item.id === product.id ? {
      ...item,
      quantity: item.quantity + product.quantity,
    } : item));
  } else {
    setCart([...cart, {
      ...product,
      quantity: product.quantity,
    },
    ]);
  }
};

  const updateCartQuantity = (product, quantity) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== product.id));
      return;
    }

  setCart((prev) => {
    const exists = prev.find((item) => item.id === product.id);

    if (exists) {
      return prev.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity,
            }
          : item
      );
    }
    return [...prev, { ...product, quantity }];
  });
};

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const checkoutProduct = (id) => {
    if (!orderedProducts.includes(id)) {
      setOrderedProducts((prev) => [...prev, id]);
    }
  };

  const isOrdered = (id) => {
    return orderedProducts.includes(id);
  };

  const getCartQuantity = (id) => {
    const item = cart.find((item) => item.id === id);
    return item ? item.quantity : 0;
  };

  const [searchTerm, setSearchTerm] = useState("");

  return (
    <StoreContext.Provider value={{ 
        wishlist, cart, toggleWishlist, addToCart, updateCartQuantity, removeFromCart, removeFromWishlist, searchTerm, setSearchTerm, getCartQuantity, 
        checkoutProduct, isOrdered 
    }}> 
      {children} 
    </StoreContext.Provider>
  );
};
export const useStore = () => useContext(StoreContext);