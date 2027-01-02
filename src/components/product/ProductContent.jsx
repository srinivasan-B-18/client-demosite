'use client'

import { use, useEffect } from 'react'
import { useAppContext } from '@/context/AppContext'
import ProductImages from './ProductImages'
import ProductInformation from './ProductInformation'

const ProductContent = ({ params }) => {
  const { id } = use(params)

  const { getProductById, product, addToCart } = useAppContext()

  useEffect(() => {
    getProductById(id)
  }, [id, getProductById])

  if (!product) {
    return <div className='h-screen bg-white text-gray-600 flex items-center justify-center text-center'>Loading product...</div>
  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 px-8 md:px-20 pt-28 md:pt-32 bg-white gap-5'>
        <div>
            <ProductImages product={product}/>
        </div>
        <div>
            <ProductInformation product={product} addToCart={addToCart}/>
        </div>
    </div>
  )
}

export default ProductContent