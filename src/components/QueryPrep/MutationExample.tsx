import { useMutation } from '@tanstack/react-query';
import React, {useState} from 'react'

async function createPost(newPost){ 
    const res= await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(newPost),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    return res.json()
    
}

const MutationExample = () => {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const { mutate, data: newPost, isError, isPending, error }= useMutation({mutationFn: createPost})
  return (
    <div>
      <h1>Mutation post query</h1>
      <input type="text" placeholder='title' value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder='body' value={body} onChange={(e)=>setBody(e.target.value)} />
      <button onClick={()=> mutate({title, body, userId:1})}>submit post</button>
      {isPending && <p>Creating post....</p>}
      {isError && <p>{error.message}</p>}
      {newPost &&  (<div>
        <h4>{newPost.title}</h4>
        <p>{newPost.body}</p>
        </div>)}

    </div>
  )
}

export default MutationExample
