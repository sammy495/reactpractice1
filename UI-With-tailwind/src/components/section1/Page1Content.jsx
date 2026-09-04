import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = () => {
  return (
    <div className='flex flex-row items-center w-full h-[90vh] gap-7 px-12 pt-12 pb-20 bg-white'>

      {/* flex-row keeps the columns beside each other, while px-10 adds space at the outer sides. */}
      {/* pt-10 keeps the top spacing and pb-20 adds extra space below the content. */}
      <LeftContent />
      <RightContent />
    </div>
  )
}

export default Page1Content