import { useState } from "react";
import { redirect, useSubmit } from "react-router-dom";
const Account = ()=>{
    const [title,setTitle] = useState('');
    const [event,setEvent] = useState('');
    const [date,setDate] = useState('');
    const [desc,setDesc] = useState('');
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
                    <h1>Добавить событие</h1>
                        <div className="account__wrapp">
                            <div className="col-l">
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
                            <div className="col-r">
                                <div className="account__btns">
                                    <button className="account__btn">Личная информация</button>
                                    <button className="account__btn">Добавленые события</button>
                                </div>
                            </div>
                        </div>
                </div>
        </section>);
}

export default Account;