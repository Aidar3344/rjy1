import Container from './Container'
import Logo from './Logo'

export default function Footer({ socials = [], copyright }) {
  return (
    <footer>
      <div className="bg-ink">
        <Container className="flex h-20 items-center justify-between">
          <Logo light />
          <ul className="flex items-center gap-[33px]">
            {socials.map(({ name, href, Icon }) => (
              <li key={name}>
                <a href={href} aria-label={name} className="block text-white transition-opacity hover:opacity-70">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
      <p className="bg-paper py-[5px] text-center text-xs text-ink">{copyright}</p>
    </footer>
  )
}
