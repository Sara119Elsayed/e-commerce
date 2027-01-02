
import {createContext,useContext,useEffect,useState} from 'react';

import {addToCart as addCartRequest,getCart} from '../services/ProductService';

import {login as loginRequest,register as registerRequest} from '../services/AuthService';

const ShopContext = createContext();

function getUserData(type, userId) {
  if (!userId) {
    return [];
  }

  const data = localStorage.getItem(`shop-${type}-${userId}`);

  return data ? JSON.parse(data) : [];
}

export function ShopProvider({ children }) {

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('shop-user');

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('shop-token') || '';
  });

  const [cart, setCart] = useState(() => {
    const savedUser = localStorage.getItem('shop-user');

    if (savedUser) {
      const currentUser = JSON.parse(savedUser);
      return getUserData('cart', currentUser.id);
    }

    return [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const savedUser = localStorage.getItem('shop-user');

    if (savedUser) {
      const currentUser = JSON.parse(savedUser);
      return getUserData('wishlist', currentUser.id);
    }

    return [];
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('shop-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('shop-user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('shop-token', token);
    } else {
      localStorage.removeItem('shop-token');
    }
  }, [token]);

  useEffect(() => {
    if (user && token) {
      localStorage.setItem(
        `shop-cart-${user.id}`,
        JSON.stringify(cart)
      );
    }
  }, [cart, user, token]);

  useEffect(() => {
    if (user && token) {
      localStorage.setItem(
        `shop-wishlist-${user.id}`,
        JSON.stringify(wishlist)
      );
    }
  }, [wishlist, user, token]);

  function addToCart(product, quantity = 1) {
    const existingProduct = cart.find(function (item) {
      return item.id === product.id;
    });

    if (existingProduct) {
      const updatedCart = cart.map(function (item) {
        if (item.id === product.id) {
          return {
            ...item,
            quantity: item.quantity + quantity,
          };
        }

        return item;
      });

      setCart(updatedCart);

    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: quantity,
        },
      ]);
    }
  }

  function removeFromCart(productId) {
    const updatedCart = cart.filter(function (item) {
      return item.id !== productId;
    });

    setCart(updatedCart);
  }

  function updateQuantity(productId, quantity) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const updatedCart = cart.map(function (item) {
      if (item.id === productId) {
        return {
          ...item,
          quantity: quantity,
        };
      }

      return item;
    });

    setCart(updatedCart);
  }

  function clearCart() {
    setCart([]);
  }

  function addToWishlist(product) {
    const exists = wishlist.find(function (item) {
      return item.id === product.id;
    });

    if (!exists) {
      setWishlist([...wishlist, product]);
    }
  }

  function removeFromWishlist(productId) {
    const updatedWishlist = wishlist.filter(function (item) {
      return item.id !== productId;
    });

    setWishlist(updatedWishlist);
  }

  function toggleWishlist(product) {
    const exists = wishlist.find(function (item) {
      return item.id === product.id;
    });

    if (exists) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }

  function isWishlisted(productId) {
    return wishlist.some(function (item) {
      return item.id === productId;
    });
  }

  const cartCount = cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);

  const cartTotal = cart.reduce(function (total, item) {
    return total + item.price * item.quantity;
  }, 0);

  async function login(credentials) {
    const result = await loginRequest(credentials);

    const loggedUser = {
      id: result.id,
      username: result.username,
      firstName: result.firstName,
      lastName: result.lastName,
      email: result.email,
      image: result.image,
    };

    setUser(loggedUser);
    setToken(result.token || result.accessToken || '');

    setCart(getUserData('cart', loggedUser.id));
    setWishlist(getUserData('wishlist', loggedUser.id));

    return result;
  }

  async function register(userData) {
    const result = await registerRequest(userData);

    const newUser = {
      id: result.id,
      username: result.username,
      firstName: result.firstName,
      lastName: result.lastName,
      email: result.email,
      image: result.image,
    };

    setUser(newUser);
    setToken(result.token || result.accessToken || '');

    setCart(getUserData('cart', newUser.id));
    setWishlist(getUserData('wishlist', newUser.id));

    return result;
  }

  function logout() {
    setUser(null);
    setToken('');
    setCart([]);
    setWishlist([]);
  }

  async function fetchCart(cartId = 1) {
    const result = await getCart(cartId);

    setCart(result.products || []);

    return result;
  }

  async function addCartRequestToServer(userId, products) {
    const result = await addCartRequest(userId, products);

    if (result.products) {
      const updatedCart = result.products.map(function (item) {
        return {
          ...item.product,
          quantity: item.quantity,
        };
      });

      setCart(updatedCart);
    }

    return result;
  }

  const value = {
    user,
    token,
    cart,
    wishlist,

    cartCount,
    cartTotal,

    isAuthenticated: Boolean(user && token),

    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,

    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isWishlisted,

    login,
    register,
    logout,

    fetchCart,
    addCartRequestToServer,

    setUser,
    setToken,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
