
'use client'

import { useAppContext } from '@/context/AppContext'
import { useRouter, useSearchParams } from 'next/navigation'

const ProductFilters = () => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const activeCategory = searchParams.get('category') || 'All'
  const { category } = useAppContext()

  const handleCategory = (categoryName) => {
    const params = new URLSearchParams(searchParams.toString())

    if (categoryName === 'All') {
      params.delete('category')
    } else {
      params.set('category', categoryName)
    }

    const query = params.toString()

    router.push(query ? `/shop?${query}` : '/shop', {
      scroll: false
    })
  }

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => handleCategory('All')}
        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
          activeCategory === 'All'
            ? 'border-orange-600 bg-orange-600 text-white'
            : 'border-gray-200 bg-white text-gray-600'
        }`}
      >
        All
      </button>

      {category?.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => handleCategory(item.name)}
          className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all ${
            activeCategory === item.name
              ? 'border-orange-600 bg-orange-600 text-white'
              : 'border-gray-200 bg-white text-gray-600 hover:border-orange-600 hover:text-orange-600'
          }`}
        >
          {item.name}
        </button>
      ))}
    </div>
  )
}

export default ProductFilters
