import React from "react";

const Card = ({
  id,
  thumbnail,
  title,
  img,
  channel,
  views,
  time,
  duration,
}) => {
  return (
    <div className="bg-[#181817] hover:bg-[#2a2a2a] transition-all duration-300 rounded-lg shadow-md w-full overflow-hidden mt-12 max-md:mt-4">
      <div className="relative cursor-pointer">
        <img
          src={thumbnail}
          alt="Card image"
          className="w-full h-48 object-cover"
        />
        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs font-semibold px-2 py-1 rounded-sm">
          <p>{duration}</p>
        </div>
      </div>

      {/* card body */}
      <div className="flex px-2 py-3">
        <img
          src={img}
          alt="Card image"
          className="w-10 h-10 rounded-full mr-3"
        />
        <div>
          <h2 className="text-lg font-semibold text-gray-100">{title}</h2>
          <p className="text-gray-400 mt-2 text-sm">{channel}</p>
          <p className="text-gray-500 text-sm mt-1">
            {views} views | {time}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
