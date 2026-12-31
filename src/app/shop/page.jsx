
'use client'

import ProductCard from '@/components/product/ProductCard'
import ProductFilters from '@/components/product/ProductFilters'
import { useAppContext } from '@/context/AppContext'
import React from 'react'
import { FiArrowDown, FiShoppingBag } from 'react-icons/fi'

const Page = () => {
  const { products } = useAppContext()

  return products ? (
    <main className="min-h-screen bg-[#F8F8F6] text-black pt-17 md:pt-28">

      {/* Hero Section */}
      <section className="px-5 md:px-12 lg:px-20 pt-10 pb-12">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">

            <div>
              <span className="text-orange-600 text-[11px] font-bold uppercase tracking-[4px]">
                The ProFuel Collection
              </span>

              <h1 className="text-4xl font-black tracking-tight mt-4 leading-[1.05]">
                FUEL YOUR
                <br />
                <span className="text-orange-600">POTENTIAL.</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-500">
              <FiShoppingBag size={18} />
              <span>
                <strong className="text-black">{products.length}</strong> Products Available
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* Products Section */}
      <section className="px-5 md:px-12 lg:px-20 pb-24">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-y border-gray-200 py-5">

            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Explore Our Collection
              </h2>
              <p className="text-xs text-gray-400 mt-1">
                Find the right supplement for your goals.
              </p>
            </div>
          </div>

          <div className="py-6">
            <ProductFilters />
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

            {products.map((item) => (
              <ProductCard product={item} key={item.id} />
            ))}

          </div>

          {products.length === 0 && (
            <div className="py-24 text-center">
              <h2 className="text-xl font-bold">No products found</h2>
              <p className="text-sm text-gray-400 mt-2">
                Try exploring another category.
              </p>
            </div>
          )}

        </div>
      </section>

    </main>
  ) : (
    <div className="flex items-center justify-center min-h-screen bg-[#F8F8F6]">
      <p className="text-sm font-semibold tracking-widest text-gray-500 animate-pulse">
        LOADING PRODUCTS...
      </p>
    </div>
  )
}

export default Page
