import Container from './Container'
import Logo from './Logo'
import { SearchIcon, LoginIcon } from './Icons'

export default function Header({ navItems = [] }) {
  return (
    <header className="border-b border-[#ddd] bg-white">
      <Container className="flex h-[79px] items-center justify-between">
        <Logo />
        <nav className="flex items-center gap-[60px]">
          <ul className="hidden items-center gap-[60px] md:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="text-lg text-ink transition-colors hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-[30px] text-ink">
            <button type="button" aria-label="Поиск" className="hover:text-accent">
              <SearchIcon />
            </button>
            <a href="#login" aria-label="Войти" className="hover:text-accent">
              <LoginIcon />
            </a>
          </div>
        </nav>
      </Container>
    </header>
  )
}
