import { useState } from "react";
import { useSubmit } from "react-router-dom";
const TodoAdd = ()=>{
    const [title,setTitle]=useState('');
    const [desc,setDesc]=useState('');
    const [image,setImage]=useState('');
    const submit = useSubmit();
    /*const handleimageChange=(evt)=>{
        const cFiles=evt.target.files;
        if(cFiles.length>0){
            const fileReader= new FileReader();
            fileReader.onload=()=>{
                setImage(fileReader.result); 
            }
            fileReader.readAsDataURL(cFiles[0]);
        }else{
            setImage('');
        }
    };*/
    const handleFormSubmit =(evt)=>{
               evt.preventDefault();
               submit(
                      {title,desc,image},
                      {action:'/add',method:"post"}
               );

};
const handleFormReset = ()=>{
    setTitle('');
    setDesc('');
    setImage('');
};
return(
    <section>
            <h1>Создание нового дела</h1>
            <form onSubmit={handleFormSubmit} onReset={handleFormReset}>
                <div className="field">
                     <label className="label">Зaгoлoвoк</label>
                     <div className="control">
                        <input className="input" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                     </div>
                </div>
                <div className="field">
                         <label className="label">Пpимeчaниe</label>
                          <div className="control">
                            <textarea className="textarea" value={desc} onChange={(e)=>setDesc(e.target.value)}/>
                    </div>
                </div>
                <div className="field">
                    <div className="file">

                        <label className="file-label">
                            <input className="file-input" type="file" accept="image/*" onChange={handleimageChange}/>
                            <span className="file-cta">
                                    <span className="file-label">
                                    Графическая иллюстрация ...
                                    </span>
                            </span>
                        
                        </label>
                    </div>
                       
                          
                </div>
                <div className="field is-grouped is-grouped-right">
                        <div className="control">
                            <input type="reset" 
                            className="button is-warning is-light" 
                            value="Cбpoc"/>
                        </div>
                        <div className="control">
                            <input type="submit" className="button is-primary" vаluе="Создать дело"/>
                        </div>
                </div>
            </form>
    </section>
);
}
export default TodoAdd;