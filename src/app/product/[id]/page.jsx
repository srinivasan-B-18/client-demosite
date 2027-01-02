import { Suspense } from 'react'
import ProductContent from '@/components/product/ProductContent'

const Page = ({ params }) => {
  return (
    <Suspense>
      <ProductContent params={params} />
    </Suspense>
  )
}

export default Page