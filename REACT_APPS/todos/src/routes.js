import { createRoutesFromElements, createBrowserRouter,Route } from 'react-router-dom';
import {addToo, getTodos,getTodo,actTodo} from "./api.js";
import App from './App.js';
import TodoList from './TodoList.js';
import TodoAdd from './TodoAdd.js';
import TodoDetail from './TodoDetail.js';
import Error from './Error.js';
//import todos from './todos.js';

const router = createBrowserRouter(
        createRoutesFromElements(
                <Route path='/' element={<App />}>
                        <Route index={true} element={<TodoList/>} loader={getTodos}/>
                        <Route path=':key' element={<TodoDetail/>} loader={getTodo} action={actTodo} errorElement={<Error></Error>}/>
                        <Route path='add' element={<TodoAdd/>} action={addToo}/>
                </Route>
        )
);
export default router;