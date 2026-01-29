"use client";

import React, { useState } from 'react'
const Page = () => {
const [tasks, settasks] = useState<string[]>([])
const [text, settext] = useState("")

function addtask() {
  settasks([...tasks, text])
  settext("")
}
function deletetask(indexToDelete:number) {
const newtasks = tasks.filter((_, index) => index !== indexToDelete);
settasks(newtasks);
}

  return (
    <div className=' min-h-screen flex justify-center items-start pt-20 bg-zinc-900 ' >

      <div className=' w-[420px] bg-zinc-800 p-6 rounded-xl shadow-lg'>
        <h1 className=' text-white text-2xl font-bold text-center mb-6'>Todo App</h1>

        <div>
      <input className=' flex-1 bg-amber-50 text-black py-2 px-3 my-9 mx-5 rounded-md outline-none' placeholder='Write a task...' type="text" value={text} onChange={(e)=> settext(e.target.value)} />

      <button onClick={addtask} className=' bg-zinc-700 text-white px-3 py-2 rounded-md' >Add</button>
      </div>

      <ul className=' mt-6 flex flex-col gap-3' >
        {tasks.map((task,index) => (
          <li className=' bg-zinc-700 text-white px-3 py-2 rounded-md flex justify-between items-center ' key={index}>{task}
          <button className=' bg-red-500 px-3 py-1 rounded-md text-sm' onClick={()=> deletetask(index)}>Delete</button>
          </li>
        ))}
      </ul>
      </div>

    </div>
  )
}

export default Page