
'use client'

import Image from 'next/image'
import React from 'react'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import Link from 'next/link'

const ProductCard = ({ product }) => {
  const price = product?.sizes?.[0]?.price
  const oldPrice = product?.sizes?.[0]?.oldPrice
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-xl sm:rounded-2xl border border-gray-200/80 bg-white p-2 sm:p-2.5 shadow-sm hover:border-orange-200 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
    >

      {/* Product Image */}
      <Link
        href={`/product/${product?.id}`}
        className="relative block overflow-hidden rounded-lg sm:rounded-xl bg-[#f5f4f1]"
      >
        <div className="relative aspect-[1/1] sm:aspect-[4/4.2] overflow-hidden">
          {product?.images?.[0] && (
            <Image
              src={product.images[0]}
              alt={product?.name || 'Product'}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
        </div>

        {/* Category */}
        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 max-w-[85%] truncate rounded-md bg-white/95 px-2 py-1 sm:px-3 sm:py-1.5 text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-gray-800 shadow-sm">
          {product?.category}
        </span>

        {/* View Icon */}
        <span className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
          <FiArrowUpRight size={17} />
        </span>

      </Link>

      {/* Product Information */}
      <div className="px-1 pt-3 sm:px-2 sm:pt-4 pb-1 sm:pb-2">

        <div className="min-h-[36px] sm:min-h-[44px]">
          <h2 className="text-xs sm:text-base font-bold leading-snug text-gray-900 line-clamp-2">
            {product?.name}
          </h2>
        </div>

        {/* Price and Stock */}
        <div className="mt-2 sm:mt-4 flex items-end justify-between gap-1">

          <div className="min-w-0">
            <p className="text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-gray-400">
              Starting from
            </p>

            <p className="mt-0.5 flex items-center text-base sm:text-xl font-extrabold tracking-tight text-gray-900">
              <FaIndianRupeeSign size={11} className="sm:hidden" />
              <FaIndianRupeeSign size={14} className="hidden sm:block" />
              {Number(price || 0).toLocaleString('en-IN')}
            </p>

            {oldPrice > price && (
              <p className="text-[9px] sm:text-xs text-gray-400 line-through">
                ₹{Number(oldPrice).toLocaleString('en-IN')}
              </p>
            )}
          </div>

          <span className="mb-1 shrink-0 rounded-full bg-emerald-50 px-1.5 py-1 sm:px-2.5 text-[8px] sm:text-[9px] font-bold text-emerald-700">
            In Stock
          </span>

        </div>

        {/* View Product */}
        <Link
          href={`/product/${product?.id}`}
          className="mt-3 sm:mt-5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-gray-950 py-2.5 sm:py-3 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-orange-600"
        >
          <span>View Product</span>
          <FiArrowUpRight size={14} />
        </Link>

      </div>

    </motion.div>
  )
}

export default ProductCard
