import React from "react";
import Card from "./Card";
import img1 from "./assets/img1.avif";
import img2 from "./assets/img2.avif";
import img3 from "./assets/img3.avif";
import img4 from "./assets/img4.avif";
import img5 from "./assets/img5.jpg";
import img6 from "./assets/img6.jpg";
import img7 from "./assets/img7.jpg";
import img8 from "./assets/img8.jpg";
import img9 from "./assets/img9.jpg";
import img10 from "./assets/img10.jpg";
import img11 from "./assets/img11.jpg";
import img12 from "./assets/img12.jpg";

import img1c from "./assets/img1-c.jpg";
import img2c from "./assets/img2-c.jpg";
import img3c from "./assets/img3-c.jpg";
import img4c from "./assets/img4-c.jpg";
import img5c from "./assets/img5-c.jpg";
import img6c from "./assets/img6-c.jpg";
import img7c from "./assets/img7-c.jpg";
import img8c from "./assets/img8-c.jpg";
import img9c from "./assets/img9-c.jpg";
import img10c from "./assets/img10-c.jpg";
import img11c from "./assets/img11-c.jpg";
import img12c from "./assets/img12-c.jpg";

const Page = () => {
  const videoData = [
    {
      id: 1,
      thumbnail: img1,
      title: "How to Learn and Study the Bible Effectively",
      img: img1c,
      channel: "Elruch TV",
      views: "23K",
      time: "7 days ago",
      duration: "12:34",
    },
    {
      id: 2,
      thumbnail: img2,
      title: "How To Build Dressing Sense in 2026 | Men's Complete Style Guide",
      img: img2c,
      channel: "Zolven",
      views: "45 minutes ago",
      time: "7 days ago",
      duration: "8:20",
    },
    {
      id: 3,
      thumbnail: img3,
      title: "Avatar: The Last Airbender | The Return of Toph",
      img: img3c,
      channel: "Netflix ",
      views: "23M",
      time: "6 months ago",
      duration: "15:45",
    },
    {
      id: 4,
      thumbnail: img4,
      title: "Dream debut for Edozie! | Wolves 2-2 Arsenal| Highlights",
      img: img4c,
      channel: "Wolves",
      views: "1.2M",
      time: "9 hours ago",
      duration: "10:12",
    },
    {
      id: 5,
      thumbnail: img5,
      title: "Spirit - Dunsin Oyekan",
      img: img5c,
      channel: "Dunsin Oyekan",
      views: "947K",
      time: "5 months ago",
      duration: "4:56",
    },
    {
      id: 6,
      thumbnail: img6,
      title: "Lenny LeBlanc - There is None  Like You",
      img: img6c,
      channel: "Don Moen",
      views: "947K",
      time: "5 months ago",
      duration: "5:30",
    },

    // dummy data for testing scroll and layout
    {
      id: 7,
      thumbnail: img7,
      title: "Mortal Kombat II | Official Trailer  Pictures",
      img: img7c,
      channel: " Warner Bros.",
      views: "5.8M",
      time: " 21 hours ago",
      duration: "3:45",
    },
    {
      id: 8,
      thumbnail: img8,
      title: "Grand Theft Auto VI - Trailer 2 | PS5 Games",
      img: img8c,
      channel: "Playstation",
      views: "1.5M",
      time: "9 months ago",
      duration: "2:49",
    },

    {
      id: 9,
      thumbnail: img9,
      title: "Bless The Lord O My Soul (Worship Medley) - CalledOut Music",
      img: img9c,
      channel: "CalledOut Music",
      views: "64k ",
      time: "5 months ago",
      duration: "24:44",
    },

    {
      id: 10,
      thumbnail: img10,
      title: "Lionel Messi & Son Heung-min LAFC vs. Inter Miami | Highlights",
      img: img10c,
      channel: "FOX Soccer",
      views: "1.1M",
      time: "4 days ago",
      duration: "7:27",
    },

    {
      id: 11,
      thumbnail: img11,
      title: "All The JavaScript You Need BEFORE React",
      img: img11c,
      channel: "Coding2Go",
      views: "100k",
      time: "1 month ago",
      duration: "6:38",
    },

    {
      id: 12,
      thumbnail: img12,
      title: "A Knight of the Seven Kingdoms | Official Trailer | HBO Max",
      img: img12c,
      channel: "HBO Max",
      views: "29M",
      time: "2 month ago",
      duration: "2:32",
    },
  ];

  return (
    <main className="min-h-screen w-full pt-20 px-4 py-10  md:pl-24 md:pr-8">
      <div className="max-w-screen-2xl mx-auto">
        <div className="text-white px-5  bg-[#181817] shadow-lg  py-3 fixed w-full top-16 flex justify-start items-center space-x-5 max-md:hidden z-10">
          <button className=" shadow border px-3 py-2 rounded-full cursor-pointer hover:bg-gray-700 transition-all duration-100">
            Football
          </button>
          <button className="border px-3 py-2 rounded-full cursor-pointer">
            Music
          </button>
          <button className="border px-3 py-2 rounded-full cursor-pointer">
            Basketball
          </button>
          <button className="border px-3 py-2 rounded-full cursor-pointer">
            Religion
          </button>
          <button className="border px-3 py-2 rounded-full cursor-pointer">
            Technology
          </button>
          <button className="border px-3 py-2 rounded-full cursor-pointer">
            News
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
          {videoData.map((video) => (
            <Card
              key={video.id}
              thumbnail={video.thumbnail}
              title={video.title}
              img={video.img}
              channel={video.channel}
              views={video.views}
              time={video.time}
              duration={video.duration}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Page;
