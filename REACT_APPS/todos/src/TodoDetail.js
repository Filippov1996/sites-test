import {useLoaderData} from  'react-router-dom';


const TodoDetail = ()=>{
    const todo = useLoaderData();

    return(
            <section>
                 {todo.done && <p className='has-text-success'>Выполнено</p>}
                 <h1>{todo.title}</h1>
                 <p>{todo.createdAt}</p>
                 {todo.description && <p>{todo.description}</p>}
                 {todo.image && <p><img src={todo.image} alt="Илюстрация"/></p>}
            </section>
    );
}
export default TodoDetail;