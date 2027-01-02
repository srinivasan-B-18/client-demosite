import Image from 'next/image'
import React from 'react'
import { BiMinus, BiPlus, BiTrash } from 'react-icons/bi'
import { FaIndianRupeeSign } from 'react-icons/fa6'

const CartItem = ({ product, incQty, decQty, removeCart }) => {

  const size = product?.sizes?.[0]

  return (
    <div className="group flex gap-3 sm:gap-5 p-3 sm:p-4 bg-white border border-gray-200 rounded-xl transition-all duration-300 hover:border-orange-200 hover:shadow-sm">

      {/* Product Image */}
      <div className="relative w-[85px] h-[95px] sm:w-[120px] sm:h-[125px] shrink-0 overflow-hidden rounded-lg bg-gray-50">
        {product?.image && (
          <Image
            src={product.image}
            alt={product?.name || 'Product'}
            fill
            sizes="(max-width: 640px) 85px, 120px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>

      {/* Product Content */}
      <div className="flex flex-1 min-w-0 flex-col justify-between">

        {/* Name and Remove */}
        <div className="flex justify-between items-start gap-2">

          <div className="min-w-0">
            <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-orange-600 mb-1">
              {product?.category}
            </p>

            <h2 className="text-sm sm:text-base font-bold text-gray-900 leading-snug line-clamp-2">
              {product?.name}
            </h2>

            <p className="text-[10px] sm:text-xs text-gray-400 mt-1">
              Size: <span className="font-semibold text-gray-700">{product.size}</span>
            </p>
          </div>

          <button
            className="shrink-0 p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
            aria-label="Remove product"
            onClick={() => removeCart(product.id,product.sizeId)}
          >
            <BiTrash size={17} />
          </button>

        </div>

        {/* Price and Quantity */}
        <div className="flex items-end justify-between gap-2 mt-3">

          <div>
            <p className="text-[9px] uppercase tracking-wider font-medium text-gray-400 mb-0.5">
              Price
            </p>

            <div className="flex items-center text-base sm:text-lg font-extrabold text-gray-900">
              <FaIndianRupeeSign size={12} />
              {product.price * product.quantity}  
            </div>

            {product.oldPrice > product.price && (
              <p className="text-[10px] text-gray-400 line-through">
                ₹{Number(product.oldPrice).toLocaleString('en-IN')}
              </p>
            )}
          </div>

          {/* Quantity */}
          <div className="flex items-center h-8 border border-gray-200 rounded-lg overflow-hidden bg-gray-50">

            <button
              className="w-7 sm:w-8 h-full flex items-center justify-center text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition"
              aria-label="Decrease quantity"
              onClick={() => decQty(product.id, product.sizeId)}
            >
              <BiMinus size={14} />
            </button>

            <span className="w-6 text-center text-xs font-bold text-gray-900">
              {product.quantity}
            </span>

            <button
              className="w-7 sm:w-8 h-full flex items-center justify-center text-gray-500 hover:text-orange-600 hover:bg-orange-50 transition"
              aria-label="Increase quantity"
              onClick={() => incQty(product.id, product.sizeId)}
            >
              <BiPlus size={14} />
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default CartItem
