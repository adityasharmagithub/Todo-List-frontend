import './App.css';

import {useState, useEffect} from 'react';

function App() {

  let [toDo, setTodo] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  let [call, setCall] = useState(1);
  const [flag, setFlag] = useState(false)


  let handleSubmit = async(e) => {
    e.preventDefault()

    try {
      const body = {task:newTodo};
      console.log(body)
      await fetch("http://localhost:5500/add-to-do", {
        method: "POST",
        headers: {"Content-type" : "application/json"},
        body:JSON.stringify(body)
      })
      setNewTodo("")
      console.log("Success")
      setCall(call+1);  
        

    
  }
  catch(error){console.error(error)};
}



useEffect(() => {
  
  fetch('http://localhost:5500/')
  .then(response => response.json())
  .then(data => {
      setTodo(data)
  })
  .catch(error => {
    console.log(error.message)
  });


}, [call, flag]);



// useEffect(() => {
//   console.log(toDo);
// }, [toDo]);

const handleDelete = async (e) => {

  setFlag(!flag)
  await fetch(`http://localhost:5500/delete/${e}`, {
    method: 'DELETE'
  })
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.error('There was a problem with the fetch operation:', error);
  });
}


  return (
    <>
      <div className="app-container">
        <div className='app-heading'><span>To Do List App</span></div>
        <div className='add-task'>
            <form onSubmit={handleSubmit}>
              <label htmlFor="task">Enter the task: </label>
              <input className='input-task' type="text" name='task' id='task' value={newTodo} onChange={(e) => {
              setNewTodo(e.target.value)
              }}/>
              <input className='submit-task' type="submit" value = "Add Task"/>
            </form>
        </div>

        <div className="todo-tasks">
              {
                toDo.map((e) => {
                  if(e.dataTodo){
                  return(
                  <div key={e.id} className='single-task'>
                  <span>{e.dataTodo}</span>
                  <div className='delete-todo' onClick={ () => {handleDelete(e.id)}}>
                    X
                  </div>
                </div>
                  )
                }
                else return(
                  <></>
                );
                })
              }

        </div>  
      </div>
    </>
  );
}

export default App;
