import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submithandler=(e)=>{
    e.preventDefault()
    console.log(title,details);
    
    const copyTask= [...task];
    copyTask.push({title,details})
    setTask(copyTask)

    setTitle('')
    setDetails('')

    
  }
  const deleteNotes = (idx)=>{
     const copytask = [...task] 
     copytask.splice(idx,1)   
     setTask(copytask)
  }
 
 
  return (
    <div className=' h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e)=>{
        submithandler(e)
      }} className='flex items-start lg:w-1/2 flex-col gap-4  p-10'> 
       <h1 className='text-3xl font-bold'>Your notes</h1>
       
        
        
          <input type="text"
        className='px-5 w-full py-2 outline-none border-2 rounded'
          placeholder='Enter notes heading '
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
          />

        <textarea type="text"
        className='px-5 w-full py-2 h-32 outline-none border-2 rounded'
         placeholder='write details'
         value={details}
         onChange={(e)=>{
           setDetails(e.target.value)
         }}
         />
        
         <button className='bg-white w-full active:scale-95 text-black outline-none px-5 py-2  rounded'>
          add notes
          </button>
       
         
        
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='text-3xl font-bold'>Your notes</h1>
        <div className='flex flex-wrap gap-5 h-full overflow-scroll mt-5'>
         {task.map(function(elem,idx){

          return  <div key={idx} className="flex justify-between flex-col h-52 w-40 bg-cover rounded-2xl p-3 text-black bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7qMZEJSG6vy2aOHZ7uuSF75vX7cOAgTl3sQ&s')]">
            <div>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
            <p className='leading-tight font-medium mt-2 text-gray-500'>{elem.details}</p>
            
            </div>
            <button onClick={()=>{
              deleteNotes(idx)
            }} className='w-full cursor-pointer active:scale-95 bg-red-600 text-white py-1 text-xs rounded font-bold'>delete</button>
          </div>
         }
         
        )}
        
        
        </div>
      </div>
    </div>
  )
}

export default App
