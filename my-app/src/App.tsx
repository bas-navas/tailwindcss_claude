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
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Passionate Developer</h2>
          <p className="text-gray-500 leading-relaxed">
            I love building beautiful and functional web experiences.
            Always learning, always growing.
          </p>
        </div>

        <section className="max-w-2xl mx-auto text-center px-6 py-16">
          <p className="text-sm font-semibold  tracking-widest uppercase text-blue-500 mb-3">about me</p>
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Who Am I?</h2>
          <div className="flex flex-col gap-4">
            <p className="text-gray-500 leading-relaxed">
              I'm a frontend developer who
              loves creating clean and
              modern web experiences.
            </p>
            <p className="text-gray-500 leading-relaxed">
              I focus on writing clean code
              and building great UI.
            </p>
          </div>
        </section>
        {/* Gradient */}
        <section className="mb-16">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600">
            gradient ฟ้าไปม่วง
          </div>
          <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">gradient 3 สี</div>
        </section>

        <section className="bg-gradient-to-r from-indigo-600 to-blue-400 h-screen my-16 flex justify-center items-center">
          <div className="text-white text-5xl font-bold">Hello World</div>
        </section>

        {/* **Section 1 — Gradient Hero** */}
        <section className="h-screen flex justify-center items-center bg-gradient-to-br from-indigo-600 to-blue-400 p-6">
          <div className="flex flex-col items-center text-center gap-4">
            <h2 className="text-5xl font-bold text-white">👋 Hi, I'm John Doe</h2>
            <p className="text-xl text-white/70">Frontend Developer</p>
            <button className="bg-white text-gray-800 px-6 py-3 rounded-full w-fit font-semibold">View My Work</button>
          </div>
        </section>

        {/* **Section 2 — Dark Section** */}
        <section className="h-screen flex justify-center items-center bg-gray-900 p-12">
          <div className="max-w-2xl w-full  flex flex-col gap-6">
            <p className="text-sm font-semibold text-blue-500 uppercase tracking-widest">my skills</p>
            <h2 className="text-4xl font-bold text-white">What I Work With</h2>
            <div className="flex flex-wrap gap-2">
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                HTML
              </span>
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                CSS
              </span>
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                JavaScript
              </span>
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                React
              </span>
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                Tailwind
              </span>
              <span className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                Node.js
              </span>
            </div>
          </div>
        </section>


      </div>
    </>
  )
}

export default App