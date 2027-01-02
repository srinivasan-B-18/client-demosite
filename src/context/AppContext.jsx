
'use client'

import { createClient } from '../lib/supabase'
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'


const AppContext = createContext(null)
  const supabase = createClient()

export const AppContextProvider = ({ children }) => {
  const [products,setProducts] = useState(null);
  const [category,setCategory] = useState(null);
  const [product,setProduct] = useState(null);
  const [cartItems,setCartItems] = useState(null);
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
      const savedCart = localStorage.getItem('cartItems')

      if (savedCart) {
          try {
              const parsedCart = JSON.parse(savedCart)

              setCartItems(
                  Array.isArray(parsedCart) ? parsedCart : []
              )
          } catch {
              setCartItems([])
          }
      }

      setInitialized(true)
  }, [])

  useEffect(() => {
      if (!initialized) return

      localStorage.setItem(
          'cartItems',
          JSON.stringify(cartItems)
      )
  }, [cartItems, initialized])

  const getProducts = async () => {
    const { error, data } = await supabase.from('products').select('*');
    if(error) {
      console.log(error.message,'error')
    }
    setProducts(data)
  };

  const getCategory = async () => {
    const { error,data } = await supabase.from('categorys').select('*');
    if(error){
      console.log(error.message,'error')
    }
    setCategory(data)
  };

  const getProductById = async (id) => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single()

    if (error) {
      console.error('POSTER FETCH ERROR:', error.message)
      return null
    }
    setProduct(data)
  };

  const addToCart = (product, size, quantity = 1) => {

    if (!product || !size) return

    const sizeId = size.id ?? size.label
    const qty = Math.max(1, Number(quantity) || 1)

    const newItem = {
      id: product.id,
        productId: product.id,
        name: product.name,
        category: product.category,
        sizeId: sizeId,
        size: size.label,
        price: Number(size.price),
        oldPrice: Number(size.oldPrice || 0),
        image: product.images?.[0] || '',
        quantity: qty
    }

    setCartItems(prev => {
      const cart = Array.isArray(prev) ? [...prev] : []

      const existingItemIndex = cart.find(
        item => item.productId === newItem.productId && item.sizeId === newItem.sizeId
      );

      if (existingItemIndex) {
        return cart.map(item =>
          item.productId === newItem.productId && item.sizeId === newItem.sizeId
            ? { ...item, quantity: item.quantity + qty }
            : item
        )
      }
      return [...cart, newItem]
    })
      console.log(cartItems,'cartItems')

  }

  const incQty = (id,size) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.sizeId === size
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    )
  }

  const decQty = (id,size) => {
    setCartItems((prev) => 
    prev.map((item) =>
      item.id === id && item.sizeId === size
        ? { ...item, quantity: Math.max((item.quantity || 1) - 1, 1) }
        : item
    ))
  };

  const removeCart = (id,size) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.id === id && item.sizeId === size))
    )
  };

  const clearCart = () => {
    setCartItems([])
  };

  useEffect(() => {
    getProducts();
    getCategory();
  },[]);

  const value = {
    products,category,getProductById,product,
    addToCart,incQty,decQty,removeCart,clearCart,
    cartItems
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useAppContext = () => {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error(
      'useAppContext must be used inside AppContextProvider'
    )
  }

  return context
}
