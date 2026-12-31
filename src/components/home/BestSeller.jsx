'use client'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
} from 'react-icons/fi'
import { useAppContext } from '@/context/AppContext'
import ProductCard from '../product/ProductCard'

const BestSeller = () => {

  const { products } = useAppContext();

  return (
    products?.length > 0 ? 
    <section className="bg-white px-3 py-14 sm:px-6 sm:py-16 md:py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 bg-[#FF7518]" />
              <p className="text-[9px] font-bold uppercase tracking-[2px] text-[#FF7518] sm:text-[10px] sm:tracking-[3px]">
                The Most Wanted
              </p>
            </div>

            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#101010] sm:text-4xl md:text-5xl">
              Best Sellers<span className="text-[#FF7518]">.</span>
            </h2>

            <p className="mt-2 max-w-md text-[10px] leading-5 text-black/50 sm:mt-3 sm:text-sm sm:leading-6">
              Discover the supplements that fuel better workouts,
              stronger performance and real progress.
            </p>
          </div>

          <Link
            href="/shop"
            className="group flex w-fit items-center gap-2 border-b border-black/20 pb-2 text-[9px] font-bold uppercase tracking-[1.5px] text-[#101010] transition-colors hover:border-[#FF7518] hover:text-[#FF7518] sm:text-[10px] sm:tracking-[2px]"
          >
            Explore All Products
            <FiArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-4">
          {
            products.map((product,index) => {
              return(
                <ProductCard product={product} key={index}/>
              )
            })
          }
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-9 flex flex-col items-center justify-between gap-4 rounded-xl bg-[#101010] px-5 py-6 text-center sm:mt-12 sm:flex-row sm:px-9 sm:py-7 sm:text-left"
        >
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[2px] text-[#FF7518] sm:text-[9px] sm:tracking-[3px]">
              Your Goals. Your Grind.
            </p>

            <h3 className="mt-2 text-lg font-extrabold uppercase text-white sm:text-2xl">
              Fuel Your Next Level.
            </h3>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 rounded-md bg-[#FF7518] px-5 py-3 text-[9px] font-bold uppercase tracking-[1.5px] text-black transition-colors hover:bg-white sm:px-6 sm:text-[10px]"
          >
            Shop Now
            <FiArrowUpRight size={15} />
          </Link>
        </motion.div>

      </div>
    </section> : <h1>No BestSellers</h1>
  )
}

export default BestSeller
