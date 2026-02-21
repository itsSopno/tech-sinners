import React from "react";

const Belli = () =>{
    return(
        <div className="bg-[#f4f4e8] min-h-screen pt-20"> 
      {/* হোম সেকশন (Hello World) */}
      <section className="w-full h-screen flex items-center justify-center">
        <h1 className="text-6xl font-bold text-black">Hello World</h1>
      </section>

      {/* স্ক্রল চেক করার জন্য বাড়তি একটি সেকশন */}
      <section className="bg-[#050505] w-full h-screen flex items-center justify-center">
        <h2 className="text-white text-4xl">Next Section (Scroll down to see sticky effect)</h2>
      </section>
    </div>
    )
}
export default Belli
