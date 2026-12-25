import { redirect } from "react-router-dom";
import data_posts from './events-data.js';

const getPosts = ()=>{
      return data_posts;   
}
const addPost = async ({request})=>{
      const fb = await request.formData();
      const newPosts = {        
            title: fb.get('title'),
            date: fb.get('date'),
            label: fb.get('event'),
            tags: ["дизайн", "мастер-класс", "креатив"],
            description: fb.get('desc'),
            status: "active",
            date_reg: fb.get('date')
      }
      data_posts.push(newPosts);
     return redirect('/');
}
const getPost = ({params}) =>{
     const url = params.url;
     const post = data_posts.find(current=>current.url===url);
     return post;
}
export {getPosts,addPost,getPost};
