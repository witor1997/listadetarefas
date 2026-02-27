import { useInput } from "../hooks/useInput";



function Login() {
    const nomedousuario = useInput();
    const handIeLogin = (e) => {
        e.preventDefault();
        console.log("Nome do usuário:", nomedousuario.value);
    }
  return(
    <form>
        <input type="text"
        placeholder="digita seu nome "
        value={nomedousuario.value}
        onChange={nomedousuario.onChange}/>
        
        <button type="submit" onClick={handIeLogin}>
            entrar
        </button>
    </form>
  )
}
export default Login
