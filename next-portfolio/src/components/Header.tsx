/* eslint-disable @next/next/no-img-element */
export default function Header() {
  return (
    <header className="header" id="header">
      <nav className="nav container">
        <a href="#" className="nav__logo">
          <img className="nav-logo" src="/logo.svg" alt="" />
        </a>
        <div className="nav__menu">
          <ul className="nav__list">
            <li className="nav__item"><a href="#home" className="nav__link active-link"><i className='bx bx-home-alt'></i></a></li>
            <li className="nav__item"><a href="#about" className="nav__link"><i className='bx bx-user'></i></a></li>
            <li className="nav__item"><a href="#portfolio-dev" className="nav__link"><i className='bx bx-book'></i></a></li>
            <li className="nav__item"><a href="#services" className="nav__link"><i className='bx bx-briefcase-alt-2'></i></a></li>
            <li className="nav__item"><a href="#contact" className="nav__link"><i className='bx bx-message-square-detail'></i></a></li>
          </ul>
        </div>
        <i className='bx bx-moon change-theme' id="theme-button"></i>
      </nav>
    </header>
  );
}


