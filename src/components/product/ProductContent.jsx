'use client'

import { use, useEffect } from 'react'
import { useAppContext } from '@/context/AppContext'
import ProductImages from './ProductImages'
import ProductInformation from './ProductInformation'

const ProductContent = ({ params }) => {
  const { id } = use(params)

  const { getProductById, product } = useAppContext()

  useEffect(() => {
    getProductById(id)
  }, [id, getProductById])

  if (!product) {
    return <div>Loading product...</div>
  }

  return (
    <div className='grid grid-cols-2 px-20 pt-32 bg-white'>
        <div>
            <ProductImages product={product}/>
        </div>
        <div>
            <ProductInformation product={product}/>
        </div>
    </div>
  )
}

export default ProductContent