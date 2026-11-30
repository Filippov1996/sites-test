import { redirect } from "react-router-dom";
import todos from "./todos.js";

const getTodos = ()=>{
    return todos;
}
export default getTodos();
export async function addTodo({request}){
    const fd = await request.formData();
    const date = new Date();

    const newTodo = {
        title:fb.get('title'),
        desc:fb.get('desc'),
        image:fb.get('image'),
        done:false,
        creditAd: date.toLocaleString(),
        key:date.getTime()
    };
    todos.push(newTodo);
    return redirect("/");

}