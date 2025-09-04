import React from 'react'

const GradientBackground = ({children, className}) => {
  return (
<div className={`relative overflow-hidden ${className}`}>
      {/* Blurred gradient blobs */}
      {/* <div className="absolute -top-40 w-[800px] h-[400px] bg-purple-500/15 blur-3xl rounded-full"></div>    */}
      <div className="absolute -top-50 w-[1000px] h-[400px] bg-blue-400/20 blur-[150px] rounded-full"></div>
      {/* <div className="absolute top-40 left-1/2 w-[500px] h-[500px] bg-pink-500/30 blur-3xl rounded-full"></div> */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-orange-400/20 blur-3xl rounded-full"></div>
      
      {/* Page Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default GradientBackground