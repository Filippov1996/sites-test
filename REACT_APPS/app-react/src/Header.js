const Header=(props)=>{
    return(
        <header className="header">
           <div className="wrapper">
               <a href="/" className="header__logo"><img src={props.logo} alt="logotype"/></a>
           </div>
       </header>
    );
}
export default Header;
