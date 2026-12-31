
import Image from 'next/image'
import React from 'react'
import { BiMinus, BiPlus, BiTrash } from 'react-icons/bi'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'

const CartItem = ({ product }) => {
  const size = product?.sizes?.[0]

  return (
    <div className="group relative grid grid-cols-1 sm:grid-cols-[145px_1fr_auto] gap-5 p-4 bg-white border border-gray-200/80 rounded-xl hover:border-orange-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300">

      {/* Product Image */}
      <div className="relative overflow-hidden rounded-lg bg-[#f4f3f0]">
        <Image
          src={product?.images?.[0]}
          alt={product?.name || 'Product'}
          width={300}
          height={300}
          className="w-full h-[200px] object-cover group-hover:scale-105 transition-transform duration-500"
        />

        <span className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm text-gray-700 text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded">
          {product?.category}
        </span>
      </div>

      {/* Product Information */}
      <div className="flex flex-col justify-between py-1 min-w-0">

        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            <span className="text-[10px] uppercase tracking-[2px] font-semibold text-gray-400">
              Available
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
            {product?.name}
          </h2>

          <p className="text-xs text-gray-400 mt-1 leading-relaxed">
            Premium fitness nutrition
          </p>

          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-gray-50 border border-gray-100">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider">
              Size
            </span>
            <span className="text-xs font-bold text-gray-800">
              {size?.label || 'N/A'}
            </span>
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-3 mt-4">

          <div className="flex items-center h-9 border border-gray-200 rounded-md overflow-hidden">

            <button
              className="w-9 h-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-black transition"
              aria-label="Decrease quantity"
            >
              <BiMinus size={15} />
            </button>

            <span className="w-8 text-center text-xs font-bold text-gray-900">
              1
            </span>

            <button
              className="w-9 h-full flex items-center justify-center text-gray-500 hover:bg-gray-100 hover:text-black transition"
              aria-label="Increase quantity"
            >
              <BiPlus size={15} />
            </button>

          </div>

          <span className="text-[10px] text-gray-400">
            Quantity
          </span>

        </div>

      </div>

      {/* Price Section */}
      <div className="flex sm:flex-col justify-between sm:items-end items-center sm:border-l sm:border-gray-100 sm:pl-5 sm:min-w-[125px]">

        <button
          className="p-2 rounded-md text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all"
          aria-label="Remove product"
        >
          <BiTrash size={18} />
        </button>

        <div className="sm:text-right">
          <p className="text-[9px] uppercase tracking-[1.5px] text-gray-400 font-semibold mb-1">
            Item Price
          </p>

          <p className="flex items-center sm:justify-end text-xl font-extrabold text-gray-900">
            <FaIndianRupeeSign size={15} />
            {Number(size?.price || 0).toLocaleString('en-IN')}
          </p>

          {size?.oldPrice > size?.price && (
            <p className="text-xs text-gray-400 line-through mt-1">
              ₹{Number(size.oldPrice).toLocaleString('en-IN')}
            </p>
          )}

          <div className="mt-3 text-[10px] font-semibold text-orange-600 flex items-center sm:justify-end gap-1">
            <span>View details</span>
            <FiArrowUpRight size={12} />
          </div>
        </div>

      </div>

    </div>
  )
}

export default CartItem
