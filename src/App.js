import './App.css';

function App() {
  return (
    <>
      <div className="app-container">
        <div className='app-heading'><span>To Do List App</span></div>
        <div className='add-task'>
            <form action="">
              <label htmlFor="task">Enter the task: </label>
              <input className='input-task' type="text" name='task' id='task'/>
              <input className='submit-task' type="submit" value = "Add Task"/>
            </form>
        </div>

        <div className="todo-tasks">
          <div className='single-task'>
            <span>Deep work for 3 hours</span>
          
          </div>

          <div className='single-task'>
            <span>Deep work for 3 hours</span>
          
          </div>

          <div className='single-task'>
            <span>Deep work for 3 hours</span>
          
          </div>

          <div className='single-task'>
            <span>Deep work for 3 hours</span>
          
          </div>

          <div className='single-task'>
            <span>Deep work for 3 hours</span>
          
          </div>
        
        </div>
      </div>
    </>
  );
}

export default App;
