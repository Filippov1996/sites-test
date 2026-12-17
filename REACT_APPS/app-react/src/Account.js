import { useState } from "react";
import { redirect,useSubmit,useLoaderData} from "react-router-dom";
import ava from './assets/img/bg/ava.jpg';
const Account = ()=>{
    const data= useLoaderData();
    const [title,setTitle] = useState('');
    const [event,setEvent] = useState('');
    const [date,setDate] = useState('');
    const [desc,setDesc] = useState('');
    const [count,setCount]=useState(2);
    const [status,setStatus] = useState(false);
    const showPosts = ()=>{
        
            if(!status){
                setStatus(true);
                setCount(data.length);
            }else{
                 setStatus(false);
                 setCount(2);
            }
            return status;
    }
    const submit = useSubmit();
    const sendForm = (e)=>{
        e.preventDefault();
        submit(
                    {title,event,date,desc},
                    {action:"/account",method:"post"}
            );
            
    }
    return(<section className="account">
                <div className="wrapper">
                    
                        <div className="account__wrapp">
                            <div className="account__fixed">
                                <div className="account__row">
                                
                                    <div className="account__profile">
                                        <img className="account__ava" src={ava}/>
                                        <div className="account__data-wrapp">
                                            <span className="account__name">Name</span>
                                            <span className="account__post">Admin</span>    
                                        </div>
                                    </div>
                                </div>
                                <div className="account__row">
                                    <h1>Добавить событие</h1>
                                    <form className="account__form" onSubmit={sendForm}>
                                            <div className="account__form-row">
                                                <input className="account__form-input" type="text" placeholder="Название" value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
                                                <input className="account__form-input" type="text" placeholder="Тип события" value={event}  onChange={(e)=>{setEvent(e.target.value)}}/>
                                                <input className="account__form-input" type="text" value={date} placeholder="Дата:" onChange={(e)=>{setDate(e.target.value)}}/>
                                            </div>
                                            <textarea  className="account__form-textarea" placeholder="Описание" value={desc} onChange={(e)=>{setDesc(e.target.value)}}/>
                                            <button type="submit" className="account__btn">Добавить</button>    
                                    </form>
                                </div>
                            </div>
                        </div>
                        <aside className="account__sidebar">
                            <span className="account__sidebar-title">Добавленые евенты </span>
                                  {data.map((item,index)=>(
                                   (index<count) &&
                                    (<div class="account__item" key={index}>
                                                <div class="account__item-top">
                                                <div class="account__item-td">
                                                    <span class="title">{item.title}</span>
                                                    <span class="date">{item.date}</span>
                                                </div>
                                                <span class="place">
                                                    {item.label}
                                                </span>
                                            </div>
                                            <div class="account__item-tags">
                                                    {item.tags.map((tag)=>(
                                                        <span class="tag">{tag}</span>
                                                    ))}
                                            </div>
                                            <span class="account__item-desc">
                                                {item.description}
                                            </span>
                                            <div class="account__data">
                                                <span class="item">
                                                    <svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <circle cx="2.52188" cy="2.52188" r="2.52188" fill="#0D38CE"/>
                                                        </svg>
                                                        {item.status && "Есть отбор"}
                                                </span>
                                                <span class="item">
                                                    <svg width="6" height="6" viewBox="0 0 6 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <circle cx="2.52188" cy="2.52188" r="2.52188" fill="#0D38CE"/>
                                                        </svg>
                                                        Регистрация до {item.date_reg}
                                                </span>
                                            </div>
                                     </div>)
                                             
                            ))}
                            <button className="account__btn" onClick={()=>showPosts()}>{!status? "Показать еще":"Скрыть"}</button>
                        </aside>
                </div>
        </section>);
}

export default Account;