import { Greeting } from "./components/Greeting";
import { NameList } from "./components/NameList";
import { BasicForm } from "./components/BasicForm";
import { LiveInput } from "./components/LiveInput";
import { CounterCalc } from "./components/CounterCalc";

function App() {
  const friends = ["Carlos", "Diego", "Marvin", "Fernando"];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <Greeting username="Juan" />
      <h3>Mis Amigos</h3>
      <NameList items={friends} />
      <h3>Formulario</h3>
      <BasicForm />
      <h3>Entrada Dinámica</h3>
      <LiveInput />
      <h3>Calculadora</h3>
      <CounterCalc />
    </div>
  );
}

export default App;
