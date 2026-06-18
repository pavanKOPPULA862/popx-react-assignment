function Button({text ,bgColor , className})
{
    const styles={
        primary:"#6c25ff",
        secondary:"#cebafb"
    }
    return(
        <button className={className} style={{ backgroundColor: styles[bgColor]} } >{text}</button>
    );
}
export default Button;