import { useContext } from "react";
import { Todoiitems } from "../store/Todo-store";

const Welcome = () => {
  const Todoitems = useContext(Todoiitems);
  return Todoitems.length === 0 && <p>Enjoy your day</p>;
};
export default Welcome;
