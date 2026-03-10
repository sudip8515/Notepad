import React, { useState } from 'react'

const App = () => {
const [title, setTitle] = useState('')
const [details, setDetails] = useState('')
const [task, setTask] = useState([])

const submitHandler =(e)=>{
  e.preventDefault()
 
const copyTask =[...task];

copyTask.push({title,details})

setTask(copyTask)
console.log(copyTask);

  setTitle('')
  setDetails('')
}

const deleteNote =(idx)=>{
  const copyTask =[...task];

  copyTask.splice(idx,1)

  setTask(copyTask)
}

  return (
    <div className='h-screen lg:flex bg-black text-white'>
     <form onSubmit={(e)=>{
      submitHandler(e)
     }}
       className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>
        <h1 className='text-3xl font-bold '>Add Notes</h1>
        
      {/*PHLA INPUT FOR HEADING*/}
        <input type="text" 
        placeholder='Enter notes heading'
        className='px-5 w-full py-2 border-2 font-medium rounded outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}

         />
         {/*DETAILED ABOUT HEADING*/}
         <textarea 
         type="text"
         placeholder='Write Details' 
         className='px-5 w-full h-32 py-2 border-2 font-medium rounded outline-none'
         value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}
         />
         <button className='bg-white w-full text-black active:scale-95 px-5 py-2 rounded outline-none'>Add Note</button>
      
     </form>
     <div className='p-10  lg:w-1/2 '>
      <h1 className='text-3xl font-bold '>Recent Notes</h1>
     <div className='flex gap-5 mt-5 items-start justify-start  flex-wrap  overflow-auto h-full'>
      {task.map(function(elem,idx){
        return <div key={idx} className='flex justify-between flex-col items-start relative pt-2 pb-4 px-2 h-52 w-40 rounded-xl text-black bg-white'>
          <div>
          <h3 className='p-2 leading-tight text-xl font-bold'>{elem.title}</h3>
          <p className=' p-2 leading-tight font-medium text-gray-500'>{elem.details}</p>
        </div>
        <button onClick={()=>{
          deleteNote(idx)
        }} className='w-full  cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delet</button>
        </div>
      })}
      
     </div>
     </div>
    </div>
  )
}

export default App
