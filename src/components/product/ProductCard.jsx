
'use client'

import Image from 'next/image'
import React from 'react'
import { FaIndianRupeeSign } from 'react-icons/fa6'
import { FiShoppingBag, FiArrowUpRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { BsEye } from 'react-icons/bs'

const ProductCard = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl border border-gray-100 p-2 shadow-sm hover:shadow-xl hover:shadow-black/5 transition-shadow duration-300"
    >
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={product?.images?.[0]}
          alt={product?.name || 'Product'}
          width={500}
          height={400}
          className="w-full h-[260px] sm:h-[280px] object-cover group-hover:scale-105 transition-transform duration-700"
        />

        <span className="absolute top-3 left-3 px-3 py-1.5 rounded-md bg-white text-gray-900 text-[10px] font-bold uppercase tracking-wider shadow-sm">
          {product?.category}
        </span>

        <Link href={`/product/${product.id}`} className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-md opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <FiArrowUpRight size={19} />
        </Link>
      </div>

      <div className="px-2 pt-4 pb-2">
            <h2 className="text-base font-bold text-gray-900 truncate">
              {product?.name}
            </h2>

        <div className="flex items-center justify-between mt-4">
          <div>
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Starting from
            </p>
            <p className="flex items-center text-xl font-extrabold text-gray-900 mt-0.5">
              <FaIndianRupeeSign size={15} />
              {product?.sizes?.[0]?.price}
            </p>
          </div>

          <span className="text-[10px] font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full">
            In Stock
          </span>
        </div>

        {/* <div className="mt-4">
          <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-2">
            Available Sizes
          </p>

          <div className="flex flex-wrap gap-2">
            {product?.sizes?.map((size, index) => (
              <span
                key={index}
                className="min-w-11 px-3 py-1.5 text-center text-[11px] font-semibold border border-gray-200 rounded-md text-gray-600 hover:border-black hover:bg-black hover:text-white transition-all cursor-pointer"
              >
                {size.label}
              </span>
            ))}
          </div>
        </div> */}

        <button className="mt-5 w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-black text-white text-[11px] font-medium uppercase tracking-wider hover:bg-orange-600 transition-colors duration-300">
          <FiArrowUpRight size={16} />
          View product
        </button>
      </div>
    </motion.div>
  )
}

export default ProductCard
