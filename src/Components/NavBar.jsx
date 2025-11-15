export const NavBar = ()=>{
    return (
        <>
        <header>
            <nav style={
                    {backgroundColor:"black",color:"white", display:"flex",justifyContent:"space-between",alignItems:"center",padding:"3px"}
                }>
                <div >
                  <h2>Logo</h2>
                </div>
                <div  style={
                    {display:"flex",gap:"10px",justifyContent:"center",alignItems:"center"}
                }>
                    <a  style={
                    {color:"white",textDecoration:"none"} }href="">IT Companies </a>
                    <a  style={
                    {textDecoration:"none",color:"white"}
                }href="">Robotics</a>
                </div>
            </nav>
        </header>
        </>
    )
}
export default NavBar