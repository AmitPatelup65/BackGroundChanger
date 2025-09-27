import React, { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div 
      className="flex justify-center items-end  h-165" 
      style={{ backgroundColor: color }}
    >
      <div className="w-auto mb-20 rounded-2xl bg-gray-200 flex justify-evenly h-10 p-2 gap-10 shadow-lg items-center shadow-black ">
        <button onClick={() => setColor("red")} className="border-2 shadow-md shadow-black font-bold rounded-4xl bg-red-500 w-20 h-7 active:scale-90">Red</button>
        <button onClick={() => setColor("green")} className="border-2 shadow-md shadow-black font-bold rounded-4xl bg-green-500 w-20 h-7 active:scale-90">Green</button>
        <button onClick={() => setColor("blue")} className="border-2 shadow-md shadow-black font-bold rounded-4xl bg-blue-600 w-20 h-7 active:scale-90">Blue</button>
        <button onClick={() => setColor("purple")} className="border-2 shadow-md shadow-black font-bold rounded-4xl bg-purple-700 w-20 h-7 active:scale-90">Purple</button>
        <button onClick={() => setColor("black")} className="border-2 shadow-md shadow-black font-bold rounded-4xl bg-black text-white w-20 h-7 active:scale-90">Black</button>
      </div>
    </div>
  );
}

export default App;
