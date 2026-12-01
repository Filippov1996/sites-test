import { createRoutesFromElements, createBrowserRouter,Route } from 'react-router-dom';
import {addToo, getTodos} from "./api.js";
import App from './App.js';
import TodoList from './TodoList.js';
import TodoAdd from './TodoAdd.js';
//import todos from './todos.js';

const router = createBrowserRouter(
        createRoutesFromElements(
                <Route path='/' element={<App />}>
                        <Route index={true} element={<TodoList/>} loader={getTodos} />
                        <Route path='add' element={<TodoAdd/>} action={addToo}/>
                </Route>
        )
);
export default router;