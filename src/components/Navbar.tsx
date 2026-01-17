import React from 'react'

const Navbar = () => {
  return (
    <div><figure className="md:flex bg-slate-100 rounded-xl p-8 md:p-0 dark:bg-slate-800">
  <img className="w-24 h-24 md:w-48 md:h-auto md:rounded-none rounded-full mx-auto" src="/img.jpeg" alt="" width="384" height="512"/>
  <div className="pt-6 md:p-8 text-center md:text-left space-y-4">
    <blockquote>
      <p className="text-lg font-medium">
        “i am amna i am student of paib.”
      </p>
    </blockquote>
    <figcaption className="font-medium">
      <div className="text-sky-500 dark:text-sky-400">
    amna
      </div>
      <div className="text-slate-700 dark:text-slate-500">
        <link rel="stylesheet" href="about" />
        <link rel="stylesheet" href="home" />
        <link rel="stylesheet" href="contect" />
      </div>
    </figcaption>
  </div>
</figure>
</div>
  )
}

export default Navbar