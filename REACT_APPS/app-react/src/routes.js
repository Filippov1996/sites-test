import { createBrowserRouter,createRoutesFromElements,Route} from "react-router-dom";
//import data_posts  from './events-data.js';
import {getPosts,addPost} from './api.js';
import App from './App.js';
import Posts from './Posts.js';
import Account from './Account.js';

const router =  createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={<App></App>}>
        <Route index={true} element={<Posts/>} loader={getPosts}></Route>
        <Route path="/account" element={<Account></Account>} action={addPost} loader={getPosts}></Route>
    </Route>
));
export default router;

