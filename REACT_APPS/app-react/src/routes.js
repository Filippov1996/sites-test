import {createBrowserRouter,createRoutesFromElements,Route} from 'react-router-dom';
import App from './App.js';
import data from './events-data.js';
import Posts from './Posts.js';
import Account from './Account.js';

const router = createBrowserRouter(
    createRoutesFromElements(
            <Route path="/" element={<App/>}>
                 <Route index={true} element={<Posts list={data}></Posts>}/>
                 <Route path='/account' element={<Account/>}/>   
            </Route>
    )
)
export default router;