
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
  }

  useEffect(() => {
    getProducts();
    getCategory();
  },[])

  const value = {products,category,getProductById,product}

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
