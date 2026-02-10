import React, { useState } from "react"
import { homeData } from "../../dummyData"
import Home from "./Home"

const Homes = () => {
  const [items] = useState(homeData)

  return (
    <>
      <section className='relative pt-3 md:pt-3 pb-2 md:pb-3'>
        <Home items={items} />
      </section>
      <div className='mb-3 md:mb-3'></div>
    </>
  )
}

export default Homes