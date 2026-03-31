function App() {
  return (
    <>
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-900">
        <p className="text-white font-bold text-xl">MyPortfolio</p>
        <div className="flex gap-6">
          <a className="text-white">Home</a>
          <a className="text-white">Work</a>
          <a className="text-white">Contact</a>
        </div>
      </nav>
      <section className="flex items-center gap-4 mt-4 bg-white p-5 mx-auto rounded-2xl shadow-md w-fit">
        {/* Avatar */}
        <div className="bg-violet-500 h-12 w-12 rounded-full flex-shrink-0" />

        {/* Text */}
        <div className="flex flex-col">
          <p className="text-base font-semibold text-gray-800">John Doe</p>
          <p className="text-sm text-gray-500">Frontend Developer</p>
        </div>
      </section>
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-3 gap-6  my-10">
          <div className="bg-white p-4 rounded-xl shadow-md">Project 1</div>
          <div className="bg-white p-4 rounded-xl shadow-md">Project 2</div>
          <div className="bg-white p-4 rounded-xl shadow-md">Project 3</div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">Project ใหญ่</div>
          <div>Project เล็ก</div>
        </div>

        <p className="flex justify-center items-center my-4">My Projects</p>
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1 bg-white p-4 rounded-xl shadow-md">
            <div className="bg-gray-200 h-24 rounded-lg mb-3"></div>
            <p>Project A</p>
          </div>
          <div className="col-span-2 bg-white p-4 rounded-xl shadow-md">
            <div className="bg-gray-200 h-24 rounded-lg mb-3"></div>
            <p>Project B</p>
          </div>
          <div className="col-span-1 bg-white p-4 rounded-xl shadow-md">
            <div className="bg-gray-200 h-24 rounded-lg mb-3"></div>
            <p>Project C</p>
          </div>
          <div className="col-span-1 bg-white p-4 rounded-xl shadow-md">
            <div className="bg-gray-200 h-24 rounded-lg mb-3"></div>
            <p>Project D</p>
          </div>
        </div>

        <section className="h-screen bg-gray-100 flex justify-center items-center my-12">
          <div className="flex flex-col gap-3 items-center text-center">
            <p className="text-5xl font-bold text-gray-800">👋 Hi, I'm John Doe</p>
            <p className="text-xl text-gray-600">Frontend Developer</p>
            <button className="bg-black text-white mt-4 px-6 py-3 rounded-full font-semibold">View My Work</button>
          </div>
        </section>
        {/* ตัวอย่างจริง — About Me Section */}
        <div className="max-w-2xl text-center mx-auto">
          <p className="text-sm font-semibold tracking-widest uppercase text-blue-500 mb-2">About Me</p>
          <h2>Passionate Developer</h2>
          <p>
            I love building beautiful and functional web experiences.
            Always learning, always growing.
          </p>
        </div>


      </div>
    </>
  )
}

export default App