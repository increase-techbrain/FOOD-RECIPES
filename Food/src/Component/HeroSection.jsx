

import CustomImage from './CustomImage'

function HeroSection() {
  const images = [
    "/image/img_1.jpg",
    "/image/img_3.jpg",
    "/image/img_4.jpg",
    "/image/img_5.jpg",
    "/image/img_6.jpg",
    "/image/img_7.jpg",
    "/image/img_8.jpg",
    "/image/img_9.jpg",
    "/image/img_10.jpg"
  ];

  return (
    <div className='section  hero'>
      <div className="col typography">
        <h1 className='title'>What Are We About</h1>
        <p className='info'>
          At Increalicious, we believe
          food is more than just a meal
          it’s an experience. We are passionate
          about bringing people
          together through flavors that excite,
          recipes that
          inspire, and a commitment
          to quality that never wavers.
          From fresh ingredients to
          creative dishes,
          our mission is to make every
          bite truly increalicious. </p>
          <button className='btn'>Explore Now</button>
       
      </div>
      <div className="col gallery">
        {images.map((src, i) =>(
        <CustomImage key={i}imgsrc={src} pt='90%' />
))}
      </div>

    </div>
  )
}

export default HeroSection
