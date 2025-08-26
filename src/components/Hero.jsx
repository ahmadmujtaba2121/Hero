function Hero() {
    return (
        <div className="select-none min-h-screen bg-gradient-to-br from-midnightBlue to-richCharcoal px-6 md:px-10 mt-20 md:mt-0">
            <div className="relative flex flex-col md:flex-row justify-between items-center md:items-start pt-20 md:pt-30 space-y-16 md:space-y-0 md:space-x-10">

                {/* Text Section */}
                <div className="w-full md:w-2/3 md:my-16 md:py-4">
                    <h1 className="font-inter text-4xl sm:text-5xl md:text-[72px] font-extrabold text-left max-w-xl md:max-w-3xl leading-[1] md:leading-[82px] tracking-tight text-white">
                        Silence Perfected. Sound Revolutionized
                    </h1>
                    <h2 className="font-inter font-light text-slate-300 text-base sm:text-lg md:text-xl md:max-w-3xl text-left tracking-[0.5px] mt-4">
                        Handcrafted titanium drivers deliver studio-grade precision while Italian leather cocoons you in whisper-quiet luxury. Experience audio as the artists intended.
                    </h2>

                    <div className="mt-6 flex flex-wrap gap-4">
                        <button className="px-6 py-4 rounded-lg bg-[#F59E0B] text-black font-semibold hover:bg-[#E5890A] transition-colors">
                            Reserve Yours Now
                        </button>
                        <button className="px-6 py-4 rounded-lg border-2 border-[#F59E0B] text-white font-semibold hover:bg-[#E5890A] transition-colors hover:text-black">
                            View Specs
                        </button>
                    </div>
                    <div className="mt-4 text-left md:text-left z-20 ">
                        <span className="text-[#F59E0B] text-xl sm:text-2xl font-bold">$899</span>
                        <span className="text-[#64748B] line-through ml-2 text-sm sm:text-base">$1,299</span>
                        <p className="text-[#94A3B8] text-xs sm:text-sm mt-2 sm:mt-4">
                            "The choice of Grammy-winning producers worldwide"
                        </p>
                        <div className="flex items-center gap-2 mt-4">
                            <div className="flex text-amber-400">
                                ⭐⭐⭐⭐⭐
                            </div>
                            <span className="text-xs text-slate-400">(4.9/5 from 2,847 reviews)</span>
                        </div>

                    </div>

                </div>

                {/* Image + Price Section */}
                <div className="relative w-full max-w-sm sm:max-w-md md:max-w-3xl flex flex-col md:pt-12 items-center pb-16 md:pb-24">
                    {/* Glow Background */}
                    <div className="absolute inset-0 flex justify-center items-center">
                        <div className="bg-slate-100/5 rounded-full w-64 h-64 sm:w-80 sm:h-80 md:w-[500px] md:h-[500px] backdrop-blur-3xl drop-shadow-2xl flex items-center justify-center blur-2xl"></div>
                    </div>

                    {/* Headphones Image */}
                    <img
                        src="/assets/hero.png"
                        alt="Headphones"
                        className="w-full h-auto object-contain z-10"
                    />

                    {/* Price Tag Section */}
                </div>
            </div>
        </div>
    )
}

export default Hero
