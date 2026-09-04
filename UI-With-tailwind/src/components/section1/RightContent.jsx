<div className="flex flex-col flex-1 h-full p-4 overflow-hidden text-white bg-amber-300 relative">

  <div className="flex w-full h-full gap-4">

    {/* First Image Card */}
    <div className="relative w-48 h-full overflow-hidden rounded-xl">
      <img
        src="https://plus.unsplash.com/premium_photo-1682145337370-f02f946ca237?q=80&w=687&auto=format&fit=crop"
        alt="Customer"
        className="w-full h-full object-cover"
      />

      {/* Content inside image */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
        <h2 className="text-xl font-bold">
          Customer
        </h2>
        <p className="text-sm">
          Prospective customer information.
        </p>
      </div>
    </div>


    {/* Second Image Card */}
    <div className="relative w-48 h-full overflow-hidden rounded-xl">
      <img
        src="https://images.unsplash.com/photo-1628164918084-ab8bc823b17d?q=80&w=1170&auto=format&fit=crop"
        alt="Segmentation"
        className="w-full h-full object-cover"
      />

      {/* Content inside image */}
      <div className="absolute bottom-0 left-0 w-full p-4 bg-black/50">
        <h2 className="text-xl font-bold">
          Segmentation
        </h2>
        <p className="text-sm">
          Analyze customer behavior and patterns.
        </p>
      </div>
    </div>

  </div>

</div>