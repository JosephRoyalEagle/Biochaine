import { Outlet } from "react-router-dom";
import EnTete from "./EnTete";
import PiedDePage from "./PiedDePage";

export default function Layout() {
  return (
    <>
      <EnTete />
      <Outlet />
      <PiedDePage />
    </>
  );
}
