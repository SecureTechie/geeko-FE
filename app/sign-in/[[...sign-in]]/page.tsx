import { SignIn } from '@clerk/nextjs'
import './signInPage.css'

export default function SignInPage() {
  return (
    <div className="signInPage">
      <SignIn forceRedirectUrl="/dashboard" />
    </div>
  )
}