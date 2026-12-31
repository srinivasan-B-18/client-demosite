import Image from 'next/image'
import React from 'react'

const ProductImages = ({ product }) => {
  return (
    <div className="">
      {product?.images?.map((img, index) => (
        <div key={index} className="">
          <Image
            src={img}
            alt={product?.name || 'Product image'}
            width={300}
            height={300}
            className='object-cover w-[400] h-[450]'
            unoptimized
          />
        </div>
      ))}
    </div>
  )
}

export default ProductImages