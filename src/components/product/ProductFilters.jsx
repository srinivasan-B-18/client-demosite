'use client'

import { useAppContext } from '@/context/AppContext'
import React, { useState } from 'react'

const ProductFilters = () => {
    const { category } = useAppContext()
    const [active, setActive] = useState('All')

    if (!category) return <p className="text-sm text-gray-400">Loading...</p>

    return (
        <div className="flex flex-wrap items-center gap-2">

        <button
            onClick={() => setActive('All')}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
            active === 'All'
                ? 'border-orange-500 bg-orange-500 text-white'
                : 'border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500'
            }`}
        >
            All
        </button>

        {category.map((item, index) => (
            <button
            key={item.id || index}
            onClick={() => setActive(item.name)}
            className={`rounded-full border px-4 py-2 text-xs font-medium capitalize transition ${
                active === item.name
                ? 'border-orange-500 bg-orange-500 text-white'
                : 'border-gray-200 text-gray-600 hover:border-orange-500 hover:text-orange-500'
            }`}
            >
            {item.name}
            </button>
        ))}
        </div>
    )
}

export default ProductFilters