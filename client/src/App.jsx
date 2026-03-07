import "./App.css";

function App() {
  return (
    <>
      <header>
        <h1>My Todo App</h1>
      </header>
      <main>
        <div>
          <input type="text" placeholder="Add a new todo..." />
          <button>Add Todo</button>
        </div>
        <div>
          <ul>
            <li>Sample Todo 1</li> <button>Delete</button>
            <button>save</button>
            <li>Sample Todo 2</li> <button>Delete</button>
            <button>save</button>
          </ul>
        </div>
      </main>
    </>
  );
}

export default App;
