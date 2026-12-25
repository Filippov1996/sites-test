import {useLoaderData} from 'react-router-dom';

const Single = ()=>{
    const post = useLoaderData();

    return(
            <section className='single_post'>
                <h1>{post.title}</h1>
                <p>{post.description}</p>
            </section>

    );

}
export default Single;