import { redirect } from "react-router-dom";
import todos from "./todos.js";

const  getTodos=({params})=>{
    console.log(params.key)
    return todos;
    
}

const addToo = async ({request})=>{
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

const getTodo = ({params}) =>{
        const key = +params.key;
        const todo = todos.find(current=>current.key===key);
        if(!todo){
            throw new Error();
        }
         console.log(params.key)
        return todo;
}
const actTodo = ({params,request})=>{
        const key = +params.key;
        const todo = todos.findIndex((current)=>current.key===key);
        if(request.method==='PATCH'){
            todos[todo].done=true;
            console.log("done")
        }else{
            todos.splice(todo,1);
            console.log("delete")
        }
        console.log(request)
        return redirect('/');    
}


export {getTodos,addToo,getTodo,actTodo};