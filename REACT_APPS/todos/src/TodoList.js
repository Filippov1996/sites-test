import { useLoaderData } from "react-router-dom";


export default function TodoList(){
      const list = useLoaderData(); 
        return(
                <>
                 <h1>Дела</h1>
                 <table className="table is-hoverable is-full-width">
                            <tbody>
                                {list.map(item=>(
                                    <tr key={item.key}>
                                          <td>
                                                {item.done && <del>{item.title}</del>}
                                                {!item.done && item.title}
                                          </td>              
                                          <td>
                                                <button className="button in-succes" title="Выполено" 
                                                disabled={item.done} onClick={()=>{setDone(item.key)}}>
                                                        &#9745;
                                                </button>
                                          </td>
                                          <td>
                                                <button className="button is-danger" title="Удалить" onClick={()=>{del(item.key)}}>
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