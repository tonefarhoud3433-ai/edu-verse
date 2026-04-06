import { Props } from '@/interfaces/LayoutInterfaces'
import AuthLayout from '../layouts/AuthLayout/layout'


export default function layout({children}:Props) {
  return (
    <div>
      <AuthLayout>
        {children}
      </AuthLayout>
    </div>
  )
}
