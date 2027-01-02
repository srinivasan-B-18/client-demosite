
'use client'

import { Suspense } from 'react'
import ProductCard from '@/components/product/ProductCard'
import ProductFilters from '@/components/product/ProductFilters'
import { useAppContext } from '@/context/AppContext'
import { FiShoppingBag } from 'react-icons/fi'
import { useSearchParams } from 'next/navigation'

const ShopContent = () => {
  const { products } = useAppContext()
  const searchParams = useSearchParams()

  const activeCategory = searchParams.get('category') || 'All'

  const filteredProducts = Array.isArray(products)
    ? products.filter((product) => {
        if (activeCategory === 'All') return true

        return product.category === activeCategory
      })
    : []

  return (
    <main className="min-h-screen bg-[#F8F8F6] pt-17 text-black md:pt-28">

      <section className="px-5 pb-12 pt-10 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

            <div>
              <span className="text-[11px] font-bold uppercase tracking-[4px] text-orange-600">
                The ProFuel Collection
              </span>

              <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight">
                FUEL YOUR
                <br />
                <span className="text-orange-600">POTENTIAL.</span>
              </h1>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-500">
              <FiShoppingBag size={18} />
              <span>
                <strong className="text-black">
                  {filteredProducts.length}
                </strong>{' '}
                Products Found
              </span>
            </div>

          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-col justify-between gap-5 border-y border-gray-200 py-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-bold tracking-tight">
                Explore Our Collection
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Find the right supplement for your goals.
              </p>
            </div>
          </div>

          <div className="py-6">
            <ProductFilters />
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <FiShoppingBag
                size={35}
                className="mx-auto text-gray-300"
              />

              <h2 className="mt-5 text-xl font-bold">
                No products found
              </h2>

              <p className="mt-2 text-sm text-gray-400">
                Try exploring another category.
              </p>
            </div>
          )}

        </div>
      </section>
    </main>
  )
}

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8F8F6]">
          <p className="animate-pulse text-sm font-semibold tracking-widest text-gray-500">
            LOADING PRODUCTS...
          </p>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  )
}

export default Page
