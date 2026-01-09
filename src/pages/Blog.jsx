export default function Blog() {
  return (
    <div className="flex flex-col mx-2 lg:mx-48">
      <h1 className="text-xl md:text-4xl lg:text-5xl font-black text-white mt-30">
        My Thoughts on Code
      </h1>
      <p className="mt-4 text-gray-400">
        Exploring React, Performance, and Everything in Between.
      </p>
      <div className="mt-15 grid grid-cols-2 md:grid-cols-5 gap-2">
        <button className="px-5 py-2 rounded cursor-pointer hover:opacity-75 bg-white text-blue-950">
          All
        </button>
        <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
          React
        </button>
        <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
          Performance
        </button>
        <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
          Projects
        </button>
        <button className="px-5 py-2 bg-blue-900 rounded cursor-pointer hover:opacity-75">
          Coding Tips
        </button>
      </div>
      <section className="mt-8">
            <div className="bg-blue-900 p-5 rounded-2xl mt-3">
                <p className="text-gray-400">React, Performance</p>
                <h1 className="text-3xl mt-2 font-bold">Optimizing React components with memoization</h1>
                <p className="mt-5 text-gray-400">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis reiciendis facere recusandae? Blanditiis beatae voluptatibus natus, totam aspernatur ratione veritatis autem, dolor non obcaecati cum quia, soluta dolore eveniet facilis.</p>
                <div className="mt-4 flex justify-between">
                    <p>1 Jan 2026</p>
                    <button className="bg-blue-950 rounded-2xl p-3 cursor-pointer">Read more</button>
                </div>
            </div>

             <div className="bg-blue-900 p-5 rounded-2xl mt-10">
                <p className="text-gray-400">React, Performance</p>
                <h1 className="text-3xl mt-2 font-bold">Optimizing React components with memoization</h1>
                <p className="mt-5 text-gray-400">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis reiciendis facere recusandae? Blanditiis beatae voluptatibus natus, totam aspernatur ratione veritatis autem, dolor non obcaecati cum quia, soluta dolore eveniet facilis.</p>
                <div className="mt-4 flex justify-between">
                    <p>1 Jan 2026</p>
                    <button className="bg-blue-950 rounded-2xl p-3 cursor-pointer">Read more</button>
                </div>
            </div>

             <div className="bg-blue-900 p-5 rounded-2xl mt-10">
                <p className="text-gray-400">React, Performance</p>
                <h1 className="text-3xl mt-2 font-bold">Optimizing React components with memoization</h1>
                <p className="mt-5 text-gray-400">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis reiciendis facere recusandae? Blanditiis beatae voluptatibus natus, totam aspernatur ratione veritatis autem, dolor non obcaecati cum quia, soluta dolore eveniet facilis.</p>
                <div className="mt-4 flex justify-between">
                    <p>1 Jan 2026</p>
                    <button className="bg-blue-950 rounded-2xl p-3 cursor-pointer">Read more</button>
                </div>
            </div>

            <div className="flex justify-between mt-20">
                <button className="bg-blue-800 p-4 rounded-2xl">Previous</button>
                <div>
                    <button className="bg-blue-800 p-4 rounded-2xl mr-1 cursor-pointer hover:scale-105 hover:bg-blue-700 transition-all">1</button>
                    <button className="p-4 rounded-2xl mr-1 cursor-pointer hover:scale-105 hover:bg-blue-700 transition-all">2</button>
                    <button className="p-4 rounded-2xl cursor-pointer hover:scale-105 hover:bg-blue-700 transition-all">3</button>
                </div>
                <button className="bg-blue-800 p-4 rounded-2xl">Next</button>
            </div>
      </section>
    </div>
  );
}
