import AmigoOculto from "./components/AmigoOculto";

export default function Admin({ isAdmin = true }) {
  return <AmigoOculto isAdmin={isAdmin} />;
}
