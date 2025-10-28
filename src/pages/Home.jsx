//* IMAGES IMPORTS
import Bg_Hero from "../assets/images/backgrounds/Bg_HeroGradient.png";
import Shape_Hero from "../assets/images/shapes/IMG_HeroFace.png";
import Element_Hero from "../assets/images/shapes/Overlay_Elements.png";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-screen bg-cover"
        style={{
          backgroundImage: `url(${Bg_Hero})`,
        }}
      >
        {/* Hero Section Decoration */}
        <div className="absolute top-1/2 left-10 flex -translate-y-1/2 flex-col items-center gap-3">
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
        </div>
        <div className="absolute top-30 right-25  flex  flex-col items-center gap-3">
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
          <div className="size-0.5 bg-white" />
          <div className="w-0.5 h-30 bg-white" />
        </div>

        {/* Grid Area */}
        <div className="navbar-container padding-container grid h-screen grid-cols-2 overflow-clip">
          {/* Left Grid */}
          <div className="relative flex h-screen flex-col justify-center">
            {/* Left Grid Decoration */}
            <img
              src={Element_Hero}
              alt="Hero Section Element"
              className="absolute -top-20 left-2/14"
            />
            {/* Content */}
            <div className="absolute">
              <h2 className="text-5xl font-bold text-white uppercase">
                we spark
              </h2>
              <h1 className="text-crimson-rose text-[4rem] leading-13 font-bold uppercase">
                building <br /> experiences
              </h1>
              <p className="relative my-15 pl-7 text-[18px] text-white before:absolute before:top-1/2 before:left-1 before:h-15 before:w-0.5 before:-translate-y-1/2 before:bg-white before:content-[''] w-[80%]">
                We fuse technology, art, and imagination to craft digital
                experiences that don't just impress — they blow minds.
              </p>

              <button className="bg-midnight-purple flex w-fit items-center px-6 py-3 font-bold text-white uppercase">
                learn more
                <span>
                  <svg
                    width="30px"
                    height="30px"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7 17L17 7M17 7H8M17 7V16"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
          {/* Right Grid */}
          <div className="relative">
            <img className="absolute bottom-0 left-20" src={Shape_Hero} alt="Hero Section Shape" width={650}  />
          </div>
        </div>
      </section>
      <section className="h-screen"></section>
    </>
  );
};

export default Home;
