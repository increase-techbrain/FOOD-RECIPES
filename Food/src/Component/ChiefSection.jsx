import React from 'react';
import ChiefCard from './ChiefCard';

function ChiefSection() {
  const chiefs = [
    {
      name: "Juan Carlos",
      img: "/chiefs/top1.jpg",
      recipesCount: "10",
      cuisine: "Mexican",
    },
    {
      name: "John Doe",
      img: "/chiefs/top2.jpg",
      recipesCount: "05",
      cuisine: "Japanese",
    },
    {
      name: "Erich Maria",
      img: "/chiefs/top3.jpg",
      recipesCount: "13",
      cuisine: "Italian",
    },
    {
      name: "Chris Brown",
      img: "/chiefs/top4.jpg",
      recipesCount: "08",
      cuisine: "American"
    },
    {
      name: "Blake Lively",
      img: "/chiefs/top5.jpg",
      recipesCount: "09",
      cuisine: "French"
    },
    {
      name: "Ben Affleck",
      img: "/chiefs/top6.jpg",
      recipesCount: "04",
      cuisine: "Indian"
    }
  ];

  return (
    <div className='section chiefs'>
      <h1 className='title'>OUR TOP CHIEFS</h1>
      <div className="top-chiefs-container">
        {chiefs.map((chief) => (
          <ChiefCard key={chief.name} chief={chief} />
        ))}
      </div>
    </div>
  );
}

export default ChiefSection;
