import bannervideo from "../assets/videos/1.mp4";
export default function VideoBanner3() {
  return (
    <div className="relative mt-[110px] sm:mt-[90px] md:mt-[150px] lg:mt-[140px] xl:mt-[160px]">

      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full md:object-fill"
        poster="https://your-fallback-image.jpg"
      >
        <source
          // src="https://videos.pexels.com/video-files/8387487/8387487-uhd_2732_1440_25fps.mp4"
          src={bannervideo}
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Play icon in the center */}
      {/* <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white/70 rounded-full p-4">
          <svg
            className="w-10 h-10 text-gray-800"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M6 4l10 6-10 6V4z" />
          </svg>
        </div>
      </div> */}
    </div>
  );
}
