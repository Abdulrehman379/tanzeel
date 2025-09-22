"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [page, setPage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-100 font-sans flex flex-col">
      <header className="bg-gray-800/90 fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-8 p-4 font-semibold text-lg">
          <button onClick={() => setPage("home")} className={`${page==="home" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-300"} hover:text-cyan-300`}>Home</button>
          <button onClick={() => setPage("about")} className={`${page==="about" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-300"} hover:text-cyan-300`}>About</button>
          <button onClick={() => setPage("contact")} className={`${page==="contact" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-gray-300"} hover:text-cyan-300`}>Contact</button>
        </nav>
      </header>

      <main className="pt-28 px-6 flex-1">
        {page==="home" && (
          <section className="max-w-5xl mx-auto text-center space-y-6">
            <h1 className="text-5xl font-extrabold text-cyan-400">Abdul Rehman – Developer</h1>
            <p className="text-lg text-gray-300">Dark futuristic design with neon cyan accents.</p>
            <img src="design&ux.jpg" alt="Futuristic code setup" className="mx-auto rounded-2xl shadow-2xl w-128 max-w-3xl"/>
          </section>
        )}
        {page==="about" && <div className="max-w-3xl mx-auto text-center">About Abdul Rehman – Futuristic Web Developer</div>}
        {page==="contact" && <div className="max-w-3xl mx-auto text-center">📧 abdulrehmanbhatti976@gmail.com | 📞 345 8229007</div>}
      </main>
    </div>
  )
}

export default Page
