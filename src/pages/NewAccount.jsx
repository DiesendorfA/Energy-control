import { Link } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'

function NewAccount() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--colors-bg-grey)' }}>
      <div className="w-full max-w-md">
        <div className="flex justify-center" style={{ marginBottom: '32px' }}>
          <img
            src="/img/logotype.svg"
            alt="Ddorf Energy"
            className="w-[233px] h-[48px]"
          />
        </div>

        <div className="flex items-center gap-3" style={{ marginBottom: '20px' }}>
          <Link to="/login" className="transition-colors hover:opacity-70">
            <img src="/img/back-btn.svg" alt="Back" className="w-6 h-6" />
          </Link>
          <h2 className="font-secondary font-medium" style={{ color: 'var(--colors-fonts)', fontSize: '20px' }}>New Account</h2>
        </div>

        <div className="rounded-[20px] p-[30px] shadow-lg" style={{ background: 'var(--colors-bg-white)' }}>
          <div>
            <Input
              type="email"
              label="email"
              icon={<img src="/img/pencil-icon.svg" alt="" className="w-5 h-5" />}
            />

            <div style={{ marginTop: '20px' }}>
              <Input
                type="password"
                label="Password"
                icon={<img src="/img/pencil-icon.svg" alt="" className="w-5 h-5" />}
              />
            </div>

            <div style={{ marginTop: '20px' }}>
              <Input
                type="password"
                label="Confirm password"
                icon={<img src="/img/pencil-icon.svg" alt="" className="w-5 h-5" />}
              />
            </div>

            <div className="flex justify-center" style={{ marginTop: '20px' }}>
              <Button
                icon={
                  <img src="/img/send-verification-code.svg" alt="" style={{ width: '24px', height: '24px' }} />
                }
              >
                Send verification code
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewAccount
