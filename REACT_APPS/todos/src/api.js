import { redirect } from "react-router-dom";
import todos from "./todos.js";

const  getTodos=()=>{
    return todos;
}
export {getTodos};

export async function addToo({request}){
    const fb = await request.formData();
    const date= new Date();
    const newTodo = {
        title:fb.get('title'),
        desc:fb.get('desc'),
        image:fb.get('image'),
        done:false,
        createdAt:date.toLocaleString(),
        key:date.getTime()
    }
    todos.push(newTodo);
    console.log(fb)
    //return redirect('/');
}