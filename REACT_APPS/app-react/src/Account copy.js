import { useState } from "react";
import { redirect, useSubmit } from "react-router-dom"; 

const Account = ()=>{
    const [title,setTitle] = useState('');
    const [event,setEvent] = useState('');
    const [date,setDate] = useState('');
    const [desc,setDesc] = useState('');
    const submit = useSubmit();
    const sendForm = (evt)=>{
            
            evt.preventDefault();
            submit(
                    {title,event,date,desc},
                    {action:"/account",method:"post"}
            );
            return redirect('/');
    }


    return(<section className="account">
        <div className="wrapper">
                    <div className="account__col-l">
                        <form className="account__form" onSubmit={sendForm}>
                            <div className="account__form-row">
                                <input className="account__form-input" type="text" placeholder="Название" onChange={(e)=>{setTitle(e.target.value)}}/>
                                <input className="account__form-input" type="text" placeholder="Тип мероприятия" onChange={(e)=>setEvent(e.target.value)}/>
                                <input className="account__form-input" type="text" placeholder="Дата" onChange={(e)=>setDate(e.target.value)}/>
                            </div>
                             <textarea className="account__form-textarea" placeholder="Описание" onChange={(e)=>setDesc(e.target.value)}/>
                             <button type="submit" className="account__btn">Добавить</button>
                        </form>
                    </div>
                    <div className="account__col-r">
                        
                    </div>
        </div>
    </section>);

}
export default Account;