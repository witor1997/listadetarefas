import ListaDeTarefas from "./components/listadetarefas";
import {Listprovider} from "./context/userContext.jsx";
import "./App.css";
function App() {


  return <Listprovider><ListaDeTarefas /></Listprovider>;
}

export default App;
