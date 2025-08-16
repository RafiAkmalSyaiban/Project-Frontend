import React from 'react'

export const Hero = () => {
  return (
    <section className='min-h-screen bg-gray-900 text-white flex items-center'>
        <div className='mx-auto max-w-7xl px-6 w-full'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>

                {/* Kiri teks */}
                <div>
                    <h1 className='text-4xl md:text-5xl font-bold leading-tight'>
                        Temukan <span className='text-blue-400'>Talenta Terbaik</span>
                    </h1>
                    <p className='mt-4 text-gray-300 max-w-lg'>
                        Posting lowongan kerja anda hari ini dan dapatkan kandidat berkualitas hanya dalam hitungan hari, mudah, cepat, dan efisien.
                    </p>

                    <div className='mt-6 flex flex-wrap gap-4'>
                        <button className='border border-gray-500 bg-blue-800 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg'>
                            Post a job
                        </button>
                        <button className='border border-gray-500 bg-gray-600/70 hover:bg-gray-800 px-6 py-3 rounded-lg font-semibold text-gray-200 transition'>
                            Browse Talent
                        </button>
                    </div>
                </div>
            
            {/* Kanan - Gambar */}
            <div>
                <img src="Gambar1.jpg" alt="gambar" width="3000"/>
            </div>
            </div>
        </div>
    </section>
  )
}
