import { Props } from "@/interfaces/LayoutInterfaces";
import MasterLayout from "../layouts/MasterLayout/layout";


export default function layout({children}:Props) {
  return (
      <MasterLayout>
        {children}
      </MasterLayout>
  )
}
