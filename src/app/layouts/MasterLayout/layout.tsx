import { Props } from "@/interfaces/LayoutInterfaces";


export default function MasterLayout({children}:Props) {
  return (
    <>
    <div>
      MasterLayout
    </div>
      {children}
    <h2>footer</h2>
    </>
  )
}
