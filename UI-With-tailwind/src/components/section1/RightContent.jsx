import React from 'react'

const RightContent = () => {
  return (
    <div className="relative flex flex-col flex-1 h-full p-4 overflow-hidden text-white bg-amber-300">

      <div className="flex w-full h-full gap-4">
        {/* First Image Card */}
        <div className="relative flex-1 min-w-0 h-full overflow-hidden rounded-xl">
          <img
            src="https://plus.unsplash.com/premium_photo-1682145337370-f02f946ca237?q=80&w=687&auto=format&fit=crop"
            alt="Customer"
            className="object-cover w-full h-full"
          />

          {/* Content inside image */}
          <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
            <h2 className="text-xl font-bold">Customer</h2>
            <p className="text-sm">Prospective customer information.</p>
          </div>
        </div>

        {/* Second Image Card */}
        <div className="relative flex-1 min-w-0 h-full overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1628164918084-ab8bc823b17d?q=80&w=1170&auto=format&fit=crop"
            alt="Segmentation"
            className="object-cover w-full h-full"
          />

          {/* Content inside image */}
          <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
            <h2 className="text-xl font-bold">Segmentation</h2>
            <p className="text-sm">Analyze customer behavior and patterns.</p>
          </div>

        </div>

        {/* Third and fourth cards use the same flexible width so all four fit in one row. */}
        <div className="relative flex-1 min-w-0 h-full overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1170&auto=format&fit=crop"
            alt="Teamwork"
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
            <h2 className="text-xl font-bold">Teamwork</h2>
            <p className="text-sm">Work together with better insights.</p>
          </div>
        </div>

        <div className="relative flex-1 min-w-0 h-full overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1170&auto=format&fit=crop"
            alt="Analytics"
            className="object-cover w-full h-full"
          />
          <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
            <h2 className="text-xl font-bold">Analytics</h2>
            <p className="text-sm">Understand customer patterns.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// Error fixed: this file now exports a React component for Page1Content to import.
export default RightContent