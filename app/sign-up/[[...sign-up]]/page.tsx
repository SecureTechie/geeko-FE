import { SignUp } from '@clerk/nextjs'
import './signUpPage.css'

export default function SignUpPage() {
  return (
    <div className="signUpPage">
      <SignUp forceRedirectUrl="/dashboard" />
    </div>
  )
}