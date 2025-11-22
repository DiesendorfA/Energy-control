import { Link, useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--colors-bg-grey)' }}>
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <img
            src="/img/logotype.svg"
            alt="Ddorf Energy"
            className="w-[233px] h-[48px]"
          />
        </div>

        <div className="rounded-[20px] p-[30px] shadow-lg" style={{ background: 'var(--colors-bg-white)' }}>
          <div>
            <Input
              type="text"
              placeholder="Username or email"
            />

            <div style={{ marginTop: '20px' }}>
              <Input
                type="password"
                placeholder="Password"
              />
            </div>

            <div className="flex justify-between" style={{ marginTop: '20px' }}>
              <Link to="/new-account" className="font-secondary font-medium hover:underline" style={{ color: 'var(--colors-blue)', fontSize: '14px' }}>
                No account?
              </Link>
              <a href="#" className="font-secondary font-medium hover:underline" style={{ color: 'var(--colors-blue)', fontSize: '14px' }}>
                Forgot password?
              </a>
            </div>

            <div className="flex justify-center" style={{ marginTop: '20px' }}>
              <Button
                onClick={handleLogin}
                icon={
                  <img src="/img/log-in.svg" alt="" style={{ width: '24px', height: '24px' }} />
                }
              >
                Log in
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
