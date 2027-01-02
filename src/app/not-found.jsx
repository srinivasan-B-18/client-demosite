
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiArrowUpRight, FiShoppingBag } from 'react-icons/fi'

const NotFound = () => {
  return (
    <main className="min-h-[85vh] flex items-center justify-center bg-[#fafafa] px-5 py-20">

      <div className="w-full max-w-2xl text-center">

        {/* 404 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <p className="text-[110px] sm:text-[180px] leading-none font-black tracking-tighter text-gray-100 select-none">
            404
          </p>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-6xl sm:text-8xl font-black tracking-tighter text-gray-950">
              4<span className="text-orange-500">0</span>4
            </span>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-orange-600">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            Lost in the process
          </span>

          <h1 className="mt-6 text-3xl sm:text-5xl font-black tracking-tight text-gray-950">
            This page is <span className="text-orange-500">out of stock.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm sm:text-base leading-relaxed text-gray-500">
            Looks like this page couldn't be found. It may have moved, been removed, or never existed.
          </p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-gray-950 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-orange-600"
          >
            <FiArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            href="/shop"
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-gray-900 transition-all duration-300 hover:border-orange-500 hover:text-orange-600"
          >
            <FiShoppingBag size={16} />
            Explore Products
            <FiArrowUpRight size={14} />
          </Link>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-16 text-[9px] font-semibold uppercase tracking-[3px] text-gray-300"
        >
          PRO FUEL — FUEL YOUR POTENTIAL
        </motion.p>

      </div>
    </main>
  )
}

export default NotFound
