import React, { useState, useEffect, useSe } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, editTodo, completeTodo, deleteTodo} from "../redux/actions"

const Todo = () =>{
    const [todo, setTodo] = useState("");
    const dispatch = useDispatch();
    const [editId, setEditId] = useState("");
    const [editText, setEditText] = useState("")
    const todos = useSelector(state=> state.todos)

    const updateTodo = (e) =>{
        setTodo(e.target.value);
    }

    const addTodos =()=>{
        console.log(todos, "todos")
      dispatch(addTodo(todo))
      setTodo("")
    }
    
    const editTask = (e) =>{
       setEditText(e.target.value)
    }
    return (<div>
    <input style={{width: "280px", textAlign: "center", height:"50px", margin: "20px"}} type="text" placeholder="enter todo" onChange={updateTodo} value = {todo}/> 
    <button style={{ border: "1px solid black", backgroundColor: 'blue', color: "#fff", padding: "10px 20px", cursor: "pointer"}} onClick={addTodos}>Add</button>
    <ul style= {{ 
        listStyle: "none", 
        padding: "0", 
        margin: "20px auto",
        maxWidth: "600px"
    }}>
        {
            todos.map(todo=>{
                return <li key = {todo.id} style={{
                    backgroundColor: "#f9f9f9",
                    padding: "15px",
                    marginBottom: "10px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                }}>
                        <input type="checkbox" checked={todo.completed} onChange={()=>dispatch(completeTodo(todo.id))} style={{cursor: "pointer", width: "18px", height: "18px"}}/>
                        {editId === todo.id ? <input style={{width: "280px", textAlign: "center", height:"50px", margin: "0", flex: "1"}} type="text" placeholder="enter todo" onChange={editTask} value = {editText}/> 
                        :<span style={{textDecoration: todo.completed ? 'line-through' : 'none', flex: "1", fontSize: "16px"}}>{todo.text}</span> }
                        <button style={{padding: "8px 15px", cursor: "pointer", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "4px"}} onClick={()=> editId === todo.id ? (() => {dispatch(editTodo(todo.id, editText)); setEditId(""); setEditText("")})() : (() => {setEditId(todo.id); setEditText(todo.text)})()}>{editId === todo.id ? "Update" : "Edit"}</button>
                        <button style={{padding: "8px 15px", cursor: "pointer", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px"}} onClick={()=>dispatch(deleteTodo(todo.id))}>Delete</button>

                </li>
            })
        }
    </ul>
    </div>)

}

export default Todo