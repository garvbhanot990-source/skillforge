function Button({
    children,
    label,
    onClick,
    disabled=false,
    color="white",
    backgroundColor="blue",
    type="button"
}){
    return(
        <button type={type} onClick={onClick} disabled={disabled} style={{color:color, backgroundColor:backgroundColor}} className="button-get-started">{children ?? label}</button>
     
    )

      
}

export default Button;