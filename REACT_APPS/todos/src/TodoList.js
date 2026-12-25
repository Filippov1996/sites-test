import { useLoaderData,Link,useSubmit } from "react-router-dom";


export default function TodoList(){
      const list = useLoaderData(); 
      const submit = useSubmit();
      const handeleDoneClick = (key)=>{
            submit(null,{action:`/${key}`,method:"patch"});
      }
      const handeleDeleteClick = (key)=>{
            submit(null,{action:`/${key}`,method:"delete"});
      }
        return(
                <>
                 <h1>Дела</h1>
                 <table className="table is-hoverable is-full-width">
                            <tbody>
                                {list.map(item=>(
                                    <tr key={item.key}>
                                          <td>
                                               <Link to={`/${item.key}`}>
                                                {item.done && <del>{item.title}</del>}
                                                {!item.done && item.title}
                                                </Link>
                                          </td>              
                                          <td>
                                                <button className="button in-success" title="Выполено" 
                                                disabled={item.done} onClick={()=>{handeleDoneClick(item.key)}} >
                                                        &#9745;
                                                </button>
                                          </td>
                                          <td>
                                                <button className="button is-danger" title="Удалить" onClick={()=>{handeleDeleteClick(item.key)}}>
                                                        &#9746;
                                                </button>
                                          </td>
                                    </tr>
                                ))}
                            </tbody>
                         </table>   
                         </>
                 );

}