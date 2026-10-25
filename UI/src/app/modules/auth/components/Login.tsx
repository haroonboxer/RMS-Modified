
import { useEffect } from 'react'
const initialValues = {
  email: '',
  password: '',
}



const Login = () => {
  useEffect(() => {
     
    const ssoUrl = process.env.REACT_APP_SSO_LIVE_SERVER_ADDRESS

    if (ssoUrl) {
       window.location.href = ssoUrl
    }
  }, [])

  return null
}

export default Login