import { useState, useEffect } from "react"

function App() {
  const [isDark, setIsDark] = useState(false)

  // โหลด preference จาก localStorage
  useEffect(() => {
    const saved = localStorage.getItem('theme')
    if (saved === 'dark') {
      setIsDark(true)
      document.documentElement.classList.add("dark")
    }
  }, [])

  // toggle
  const toggleDark = () => {
    setIsDark(!isDark)
    if (!isDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }


  return (
    <>
      <nav className="flex justify-between items-center px-8 py-4 bg-gray-900">
        <p className="text-white font-bold text-xl">MyPortfolio</p>
        {/* <!-- menu ปกติ — ซ่อนใน mobile --> */}
        <div className="hidden md:flex gap-6">
          <a className="text-white">Home</a>
          <a className="text-white">Work</a>
          <a className="text-white">Contact</a>
        </div>
        {/* <!-- hamburger — แสดงใน mobile --> */}
        <button className="block md:hidden text-white text-2xl cursor-pointer">☰</button>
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
        {/* บทที่ 7: Borders & Shadows */}
        <div className="my-4">
          <button className="ring-2 ring-blue-500 ring-offset-2">Click</button>
          <div className="border border-gray-200 rounded-xl p-4 shadow-lg shadow-blue-500/30">...</div>
          <hr className="border-t border-gray-200 my-6" />
          <div className="border-l-4 border-blue-500 pl-4">...</div>
        </div>

        <div className="bg-white border rounded-2xl shadow-md border-gray-100 p-6">
          <div className="bg-gray-100 h-40 rounded-xl mb-4"></div>
          <h3 className="font-bold text-gray-800 mb-1">Project Name</h3>
          <p className="text-sm text-gray-500">Shot description here</p>
        </div>

        <div className="grid grid-cols-3 gap-6 my-8">
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-blue-500 p-6">
            <div className='bg-gray-100 h-40 flex justify-center items-center mb-4'>
              <p className="text-lg font-bold text-gray-800">⚛️ React</p>
            </div>
            <p className="text-sm text-gray-500">A js library for building UIs</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-purple-500 p-6">
            <div className='bg-gray-100 h-40 flex justify-center items-center mb-4'>
              <p className="text-lg font-bold text-gray-800">🎨 Tailwind</p>
            </div>
            <p className="text-sm text-gray-500">A js library for building UIs</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md border-t-4 border-green-500 p-6">
            <div className='bg-gray-100 h-40 flex justify-center rounded-xl items-center mb-4'>
            </div>
            <p className="text-lg font-bold text-gray-800">🟢 Node.js </p>
            <p className="text-sm text-gray-500">A js library for building UIs</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 my-8">
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-blue-500 p-6">
            <p className="text-3xl mb-3">⚛️</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">React</h3>
            <p className="text-sm text-gray-500 leading-relaxed">A js library for building modern UIs</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-purple-500 p-6">
            <p className="text-3xl mb-3">🎨</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Tailwind</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Utility-first CSS framework</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-green-500 p-6">
            <p className="text-3xl mb-3">🟢</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Node.js</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Backend JavaScript runtime</p>
          </div>
          {/* leading-relaxed คำอธิบายอ่านง่ายขึ้น */}
        </div>

        <div>
          {/* บทที่ 8: Hover & Transitions */}
          <button className="bg-blue-500 text-white px-6 py-3 
          rounded-full hover:bg-blue-600 transition-colors duration-200"
          >Click Me</button>
          <br /> <br />
          <button className="bg-black text-white px-6 py-3 rounded-full 
          hover:scale-105 transition-transform duration-200">Clicl Me</button>
        </div>


        <div className="grid grid-cols-3 gap-6 my-8">
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-blue-500 p-6
          hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-in-out">
            <p className="text-3xl mb-3">⚛️</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">React</h3>
            <p className="text-sm text-gray-500 leading-relaxed">A js library for building modern UIs</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-purple-500 p-6
          hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-in-out">
            <p className="text-3xl mb-3">🎨</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Tailwind</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Utility-first CSS framework</p>
          </div>
          <div className="bg-white rounded-2xl shadow-md border-t-4 border-green-500 p-6
          hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-in-out">
            <p className="text-3xl mb-3">🟢</p>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Node.js</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Backend JavaScript runtime</p>
          </div>
          {/* leading-relaxed คำอธิบายอ่านง่ายขึ้น */}
        </div>


        {/* ✨ เวอร์ชันสมบูรณ์ */}

        {/* Section 1 — Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          {[
            { emoji: '⚛️', name: 'React', desc: 'A JS library for building modern UIs', color: 'border-blue-500' },
            { emoji: "🎨", name: "Tailwind", desc: "Utility-first CSS framework", color: "border-purple-500" },
            { emoji: "🟢", name: "Node.js", desc: "Backend JavaScript runtime", color: "border-green-500" }
          ].map((skill) => (
            <div key={skill.name} className={`bg-white rounded-2xl shadow-md border-t-4 ${skill.color} p-6
          hover:shadow-xl hover:-translate-y-1 transition duration-300 ease-in-out`}>
              <p className="text-3xl mb-3">{skill.emoji}</p>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{skill.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{skill.desc}</p>
            </div>
          ))}
        </div>


      </div>

      {/* Dark mode */}
      <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
        {/* Section 2 — Hero Section */}
        <section className="h-screen bg-gray-100 dark:bg-gray-900 flex justify-center items-center px-6 lg:px-0">
          <div className="flex flex-col text-center gap-3">
            <p className="text-3xl lg:text-5xl font-bold text-gray-800 dark:text-white">👋 Hi, I'm John Doe</p>
            <p className="text-xl text-gray-500 dark:text-gray-400">Frontend Developer</p>
            <button className="bg-black dark:bg-white text-white dark:text-gray-900 mt-4 px-6 py-3 w-fit mx-auto rounded-full font-semibold
            hover:bg-gray-800 cursor-pointer transition duration-200">View My Work</button>
          </div>
        </section>

        {/* Section 3 — About Me */}
        <section className="dark:bg-gray-800 transition-colors duration-300">
          <div className="max-w-2xl mx-auto text-center lg:text-left px-6 lg:px-0 py-16">
            <p className="text-sm font-semibold tracking-widest uppercase text-blue-500 dark:text-blue-400 mb-3">about me</p>
            <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">Who Am I?</h2>
            <div className="flex flex-col gap-4">
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                I'm a frontend developer who
                loves creating clean and
                modern web experiences.
              </p>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                I focus on writing clean code
                and building great UI.
              </p>
            </div>
          </div>
        </section>

        <button onClick={toggleDark}
          className="fixed top-4 right-4 px-4 py-2 rounded-full
          bg-gray-200  dark:bg-gray-700
          text-gray-800  dark:text-white
          text-sm font-medium transition duration-200">
          {isDark ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

    </>
  )
}

export default App