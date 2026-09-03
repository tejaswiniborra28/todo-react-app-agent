import React, { useEffect, useMemo, useState, useTransition } from 'react'
import "./Todo.css";
import useFetch from './useFetch';
import  {List, AutoSizer}  from 'react-virtualized';

const Todo = () => {
  // const [todos, setTodos] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  // const [filteredTodos, setFilteredTodos] = useState([]);
  const [isPending, startTransition] = useTransition();

  const todos = useFetch("https://jsonplaceholder.typicode.com/todos")

  const updateSearch = (e) => {
    setSearchInput(e.target.value);

    startTransition(() => {
      setSearchTerm(e.target.value);
    })
  }


  const filteredTodos = useMemo(() => {
    if (!todos) return [];
    if (searchTerm.length === 0) return todos;
    return todos.filter((todo) => todo.title?.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [searchTerm, todos])


  // const fetchTodos = async () => {
  //   try {
  //     const res = await fetch("https://jsonplaceholder.typicode.com/todos");
  //     const data = await res.json();
  //     setTodos(data)
  //   }
  //   catch (error) {
  //     console.log(error);
  //   }
  // }


  // useEffect(() => {
  //   fetchTodos();
  // }, []);


const rowRenderer = ({ index, key, style }) => (
  <div key={key} style={style}>
    {filteredTodos[index]?.id}
  </div>
)

  return (
    <div className='todo-container'>
      <h2> Todo app</h2>
      <input placeholder='search' value={searchInput} onChange={updateSearch} />
      {isPending && <p>Loading.......</p>}
      <div style={{ height: '1000px' }}>
        <AutoSizer>
          {({ width, height }) => (
            <List 
              width={600}
              height={height}
              rowCount={filteredTodos.length}
              rowHeight={20}
              rowRenderer={rowRenderer}
            />
          )}
        </AutoSizer>
      </div> 
      {/* <ul>
        {filteredTodos?.length > 0 && filteredTodos.map((todo) => {
          return <li>
            <h6>{todo.title}</h6> */}
            {/* <p>{todo.status}</p> */}
          {/* </li>
        })}
      </ul> */}

      
    </div>
  )
}

export default Todo;
