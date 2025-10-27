/* eslint-disable @next/next/no-img-element */
export function HomeSection() {
  return (
    <section className="home section" id="home">
      <div className="home__container container grid">
        <div className="home__content grid">
          <div className="home__social">
            <a href="https://www.linkedin.com/in/kavindazue/" target="_blank" className="home__social-icon"><i className="uil uil-linkedin-alt"></i></a>
            <a href="https://instagram.com/kiwiyaaa" target="_blank" className="home__social-icon"><i className="fa fa-instagram"></i></a>
            <a href="https://github.com/kiwizu3" target="_blank" className="home__social-icon"><i className="uil uil-github-alt"></i></a>
          </div>
          <div className="home__img">
            <svg className="home__blob" viewBox="0 0 200 187" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink">
              <mask id="mask0" mask-type="alpha">
                <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z" />
              </mask>
              <g mask="url(#mask0)">
                <path d="M190.312 36.4879C206.582 62.1187 201.309 102.826 182.328 134.186C163.346 165.547 130.807 187.559 100.226 186.353C69.6454 185.297 41.0228 161.023 21.7403 129.362C2.45775 97.8511 -7.48481 59.1033 6.67581 34.5279C20.9871 10.1032 59.7028 -0.149132 97.9666 0.00163737C136.23 0.303176 174.193 10.857 190.312 36.4879Z" />
                <image className="home__blob-img" x="12" y="18" xlinkHref="/assets/img/profile.png" />
              </g>
            </svg>
          </div>
          <div className="home__data">
            <h1 className="home__title">Hi 👋 I&apos;m Kavinda</h1>
            <h3 className="home__subtitle">Developer. Designer.</h3>
            <p className="home__description">Designer crafting masterpieces. Developer blending tech and creativity.</p>
            <a href="#contact" className="button button--flex">Contact Me <i className="uil uil-message button__icon"></i></a>
          </div>
        </div>
        <div className="home_scroll">
          <a href="#about" className="home__scroll-button button--flex">
            <i className="uil uil-mouse-alt home__scroll-mouse"></i>
            <span className="home__scroll-name">Scroll down</span>
            <i className="uil uil-arrow-down homw__scroll-arrow"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="about section" id="about">
      <h2 className="section__title"> About Me</h2>
      <span className="section__subtitle">My introduction</span>
      <div className="about__container container grid">
        <img src="/assets/img/about.jpg" alt="" className="about__img" />
        <div className="about__data">
          <p className="about__description">Kandy, Srilanka-based UI Designer & Front End Developer crafting immersive interfaces with HTML, CSS, and React. Specializing in Next.js, I blend tech prowess with creative finesse to deliver elegant and efficient code.<br /><br /><a className="view-button-portfolio  active-link-alt" href="https://kavindafolio.carrd.co/" target="_blank"><strong>View</strong></a> some stills I&apos;ve done.</p>
          <div className="about__info">
            <div><span className="about__info-title">05+</span><span className="about__info-name">Years <br /> experience </span></div>
            <div><span className="about__info-title">03+</span><span className="about__info-name">Companies <br /> worked </span></div>
            <div><span className="about__info-title">120+</span><span className="about__info-name">Completed <br /> projects </span></div>
          </div>
          <div className="about__buttons">
            <a download="Kiwiyaaa's CV" target="_blank" href="/assets/pdf/kiwiyaaa.pdf" className="button button--ghost">Download CV <i className="uil uil-download-alt button__icon"></i></a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DevPortfolioSection() {
  return (
    <section className="portfolio section" id="portfolio-dev">
      <h2 className="section__title">Development Portfolio</h2>
      <span className="section__subtitle">Most Recent Web Apps</span>
      <div className="portfolio__container container swiper-container">
        <div className="swiper-wrapper">
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-4.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">The Potter Collective</h3><p className="portfolio__description">Harry Potter Collection</p><a href="https://pottercollective.vercel.app" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-0.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">English to Gibberish</h3><p className="portfolio__description">An online translator for gibberish</p><a href="https://kiwis-gibberish.vercel.app/" target="_blank" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-1.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Go Home Gota 2022</h3><p className="portfolio__description">A web page for #gotagohome protest.</p><a href="https://ghg.vercel.app" target="_blank" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-2.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Dia Bot Mock App</h3><p className="portfolio__description">Web app for a voice assistant of a telco company.</p><a href="https://diabot.vercel.app/" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-3.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">The Ceylon Curry House</h3><p className="portfolio__description">Digital restaurant menu.</p><a href="https://theceyloncurryhouse.netlify.app/index_v2.html" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-5.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Flappy Frenzy</h3><p className="portfolio__description">An HTML5 Game built for fun</p><a href="https://kiwigamesflap.vercel.app/" className="button button--flex button--small portfolio__button">Visit</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/web/web-6.png" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Tour Website</h3><p className="portfolio__description">A hero section for tour website</p><a href="https://w3b-0001.vercel.app/" className="button button--flex button--small portfolio__button">Visit</a></div></div>
        </div>
        <div className="swiper-button-next"><i className="uil uil-angle-right-b swiper-portfolio-icon"></i></div>
        <div className="swiper-button-prev"><i className="uil uil-angle-left-b swiper-portfolio-icon"></i></div>
        <div className="swiper-pagination"></div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section className="skills section" id="skills">
      <h2 className="section__title">Skills</h2>
      <span className="section__subtitle">My technical level</span>
      <div className="skills__container container grid">
        <div>
          <div className="skills__content skills__open">
            <div className="skills__header"><i className="uil uil-brackets-curly skills__icon"></i><div><h1 className="skills__title">Development</h1><span className="skills__subtitle">More than 5 years</span></div><i className="uil uil-angle-down skills__arrow"></i></div>
            <div className="skills__list grid">
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">React</h3><div className="skills__number">82%</div></div><div className="skills__bar"><div className="skills__percentage skills__react"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Tailwind</h3><div className="skills__number">90%</div></div><div className="skills__bar"><div className="skills__percentage skills__bootstrap"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Bootstrap</h3><div className="skills__number">90%</div></div><div className="skills__bar"><div className="skills__percentage skills__bootstrap"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Javascript</h3><div className="skills__number">90%</div></div><div className="skills__bar"><div className="skills__percentage skills__javascript"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">React Native</h3><div className="skills__number">80%</div></div><div className="skills__bar"><div className="skills__percentage skills__react"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Flutter</h3><div className="skills__number">60%</div></div><div className="skills__bar"><div className="skills__percentage skills__flutter"></div></div></div>
            </div>
          </div>
          <div className="skills__content skills__close">
            <div className="skills__header"><i className="uil uil-brush-alt skills__icon"></i><div><h1 className="skills__title">Graphic Designing</h1><span className="skills__subtitle">More than 5 years</span></div><i className="uil uil-angle-down skills__arrow"></i></div>
            <div className="skills__list grid">
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Illustrator</h3><div className="skills__number">80%</div></div><div className="skills__bar"><div className="skills__percentage skills__ai"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Photoshop</h3><div className="skills__number">96%</div></div><div className="skills__bar"><div className="skills__percentage skills__ps"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Krita</h3><div className="skills__number">60%</div></div><div className="skills__bar"><div className="skills__percentage skills__krita"></div></div></div>
              <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Figma</h3><div className="skills__number">45%</div></div><div className="skills__bar"><div className="skills__percentage skills__figma"></div></div></div>
            </div>
          </div>
          <div>
            <div className="skills__content skills__close">
              <div className="skills__header"><i className="uil uil-video skills__icon"></i><div><h1 className="skills__title">Motion Graphics</h1><span className="skills__subtitle">More than 5 years</span></div><i className="uil uil-angle-down skills__arrow"></i></div>
              <div className="skills__list grid">
                <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">After Effects</h3><div className="skills__number">85%</div></div><div className="skills__bar"><div className="skills__percentage skills__ae"></div></div></div>
                <div className="skills__data"><div className="skills__titles"><h3 className="skills__name">Premiere Pro</h3><div className="skills__number">90%</div></div><div className="skills__bar"><div className="skills__percentage skills__pp"></div></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function QualificationsSection() {
  return (
    <section className="qualification section">
      <h2 className="section__title">Qualifications</h2>
      <div className="section__subtitle">My personal journey</div>
      <div className="qualification__container container">
        <div className="qualification__tabs">
          <div className="qualification__button button--flex qualification__active" data-target="#work"><i className="uil uil-briefcase-alt qualification__icon"></i>Work</div>
          <div className="qualification__button button--flex" data-target="#education"><i className="uil uil-graduation-cap qualification__icon"></i>Education</div>
        </div>
        <div className="qualification__sections">
          <div className="qualification__content" data-content id="education">
            <div className="qualification__data"><div><h3 className="qualification__title">MSc in IT and Strategic Innovation</h3><span className="qualification__subtitle">Kingston University London</span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>Jan, 2023 - Jan, 2024</div></div><div><span className="qualification__rounder"></span><span className="qualification__line"></span></div></div>
            <div className="qualification__data"><div></div><div><span className="qualification__rounder"></span><span className="qualification__line"></span></div><div><h3 className="qualification__title">BCS Certificate Level</h3><span className="qualification__subtitle">BCS, The Chartered Institute for IT</span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>Mar, 2022 - Sept, 2022</div></div></div>
            <div className="qualification__data"><div><h3 className="qualification__title">GCE OL & GCE AL</h3><span className="qualification__subtitle">Kingswood College</span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>Mar, 2007 - Sept, 2015</div></div><div><span className="qualification__rounder"></span></div></div>
          </div>
          <div className="qualification__content qualification__active" data-content id="work">
            <div className="qualification__data"><div></div><div><span className="qualification__rounder"></span><span className="qualification__line"></span></div><div><h3 className="qualification__title">Product Manager</h3><span className="qualification__subtitle"><a className="active-link-alt" href="https://imigames.io/" target="_blank">IMI Games</a></span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>July, 2022 - Running</div></div></div>
            <div className="qualification__data"><div><h3 className="qualification__title">Front End Developer</h3><span className="qualification__subtitle"><a className="active-link-alt" href="https://getshoutout.com/" target="_blank">ShoutOUT Labs</a></span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>July, 2018 - July, 2022</div></div><div><span className="qualification__rounder"></span><span className="qualification__line"></span></div></div>
            <div className="qualification__data"><div></div><div><span className="qualification__rounder"></span><span className="qualification__line"></span></div><div><h3 className="qualification__title">IT Executive (Administration)</h3><span className="qualification__subtitle"><a className="active-link-alt" href="https://lmd.lk/" target="_blank">Media Services</a></span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>May, 2017 - June, 2018</div></div></div>
            <div className="qualification__data"><div><h3 className="qualification__title">UI Engineer Intern</h3><span className="qualification__subtitle"><a className="active-link-alt" href="https://www.lunahlabs.com/" target="_blank">Unipoint</a></span><div className="qualification__calendar"><i className="uil uil-calendar-alt"></i>June, 2016 - May, 2017</div></div><div><span className="qualification__rounder"></span></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="services section" id="services">
      <h2 className="section__title">Services</h2>
      <span className="section__subtitle">What I offer</span>
      <div className="services__container container grid">
        <div className="services__content"><div><i className="uil uil-arrow services__icon"></i><h3 className="services__title">Software <br /> Development</h3><span className="button button--flex button--small button--link services__button">View More<i className="uil uil-arrow-right button__icon"></i></span><div className="services__modal"><div className="services__modal-content"><h4 className="services__modal-title">Software <br /> Development</h4><i className="uil uil-times services__modal-close"></i><ul className="services__modal-services grid"><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I design web architecture.</p></li><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I create web and mobile Apps</p></li><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I maintain and modify software.</p></li></ul></div></div></div></div>
        <div className="services__content"><div><i className="uil uil-brush-alt services__icon"></i><h3 className="services__title">Graphic <br /> Designing</h3><span className="button button--flex button--small button--link services__button">View More<i className="uil uil-arrow-right button__icon"></i></span><div className="services__modal"><div className="services__modal-content"><h4 className="services__modal-title">Graphic <br /> Designing</h4><i className="uil uil-times services__modal-close"></i><ul className="services__modal-services grid"><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I develop user interface.</p></li><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I visualize ideas.</p></li><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I restructure ui/ux components.</p></li></ul></div></div></div></div>
        <div className="services__content"><div><i className="uil uil-video services__icon"></i><h3 className="services__title">Motion <br /> Graphics</h3><span className="button button--flex button--small button--link services__button">View More<i className="uil uil-arrow-right button__icon"></i></span><div className="services__modal"><div className="services__modal-content"><h4 className="services__modal-title">Motion <br /> Graphics</h4><i className="uil uil-times services__modal-close"></i><ul className="services__modal-services grid"><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I create intros and trailers.</p></li><li className="services__modal-service"><i className="uil uil-check-circle services__modal-icon"></i><p>I edit raw footage into stories.</p></li></ul></div></div></div></div>
      </div>
    </section>
  );
}

export function MotionPortfolioSection() {
  return (
    <section className="portfolio section" id="portfolio-motion">
      <h2 className="section__title">Motion Portfolio</h2>
      <span className="section__subtitle">Most Recent Clips</span>
      <div className="portfolio__container container swiper-container">
        <div className="swiper-wrapper">
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/work/work1.jpg" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">The World on Adobe XD</h3><a href="https://fb.watch/7YQK4XtmMk/" target="_blank" className="button button--flex button--small portfolio__button"><i className="uil uil-play button__icon__play"></i>Watch</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/work/work2.jpg" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Dropped myself into a jungle</h3><a href="https://fb.watch/7YQP3RcEpK/" className="button button--flex button--small portfolio__button"><i className="uil uil-play button__icon__play"></i>Watch</a></div></div>
              <div className="portfolio__content grid swiper-slide"><img src="/assets/img/work/work3.jpg" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Valentine&apos;s Drawing</h3><a href="https://fb.watch/7YRg4BqQU3/" className="button button--flex button--small portfolio__button"><i className="uil uil-play button__icon__play"></i>Watch</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/work/work4.jpg" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">GTA 5 | The Destination</h3><a href="https://fb.watch/7YRxlAvVio/" className="button button--flex button--small portfolio__button"><i className="uil uil-play button__icon__play"></i>Watch</a></div></div>
          <div className="portfolio__content grid swiper-slide"><img src="/assets/img/work/work5.jpg" alt="" className="portfolio__img" /><div className="portfolio__data"><h3 className="portfolio__title">Valorant Fracture Map Run</h3><a href="https://fb.watch/7YS7wbWtsd/" className="button button--flex button--small portfolio__button"><i className="uil uil-play button__icon__play"></i>Watch</a></div></div>
        </div>
        <div className="swiper-button-next"><i className="uil uil-angle-right-b swiper-portfolio-icon"></i></div>
        <div className="swiper-button-prev"><i className="uil uil-angle-left-b swiper-portfolio-icon"></i></div>
        <div className="swiper-pagination"></div>
      </div>
    </section>
  );
}

export function ProjectSection() {
  return (
    <section className="project section">
      <div className="project__bg">
        <div className="project__container container grid">
          <div className="project__data">
            <h2 className="project__title">You have a new project</h2>
            <p className="project__description">Contact me now and get a <span id="demo"></span>% discount on your new project!</p>
            <a href="#contact" className="button button--flex button--white">Contact Me<i className="uil uil-message project__icon button__icon"></i></a>
          </div>
          <img src="/assets/img/project.png" alt="" className="project__img" />
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact section" id="contact">
      <h2 className="section__title">Contact Me</h2>
      <span className="section__subtitle">Get in touch</span>
      <div className="contact__container container grid">
        <div>
          <div className="contact__information"><i className="uil uil-phone contact__icon"></i><div><h3 className="contact__title">Call Me</h3><span className="contact__subtitle">+9477 037 0909</span></div></div>
          <div className="contact__information"><i className="uil uil-envelope contact__icon"></i><div><h3 className="contact__title">Email</h3><span className="contact__subtitle">kiwiyaaa@gmail.com</span></div></div>
          <div className="contact__information"><i className="uil uil-map-marker contact__icon"></i><div><h3 className="contact__title">Location</h3><span className="contact__subtitle">Peradeniya, Sri Lanka</span></div></div>
          <form action="#" method="POST" className="contact__form grid" name="contact-kiwi-form" data-netlify="true">
            <div className="contact__inputs grid">
              <div className="contact__content"><label htmlFor="name" className="contact__label">Name</label><input name="name" type="text" id="name" className="contact__input" required /></div>
              <div className="contact__content"><label htmlFor="email" className="contact__label">Email</label><input name="email" type="email" id="email" className="contact__input" required /></div>
            </div>
            <div className="contact__content"><label htmlFor="project-contact" className="contact__label">Project</label><input name="project" type="text" id="project-contact" className="contact__input" required /></div>
            <div className="contact__content"><label htmlFor="message-contact" className="contact__label">Message</label><textarea name="message" cols={0} rows={7} id="message-contact" className="contact__input"></textarea></div>
            <div><button type="submit" className="button button--flex send__button">Send Message<i className="uil uil-message button__icon"></i></button></div>
          </form>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__bg">
        <div className="footer__container container grid">
          <div><img className="footer-logo" src="/logo-white.svg" alt="" /></div>
          <ul className="footer__links">
            <li><a href="#services" className="footer__link">Services</a></li>
            <li><a href="#portfolio-dev" className="footer__link">Portfolio</a></li>
            <li><a href="#contact" className="footer__link">Contact</a></li>
          </ul>
          <div className="footer__socials">
            <a href="https://www.instagram.com/kiwiyaaaa/" className="footer__social" target="_blank"><i className="uil uil-facebook-f"></i></a>
            <a href="https://www.facebook.com/kiwiyaaa/" target="_blank" className="footer__social"><i className="uil uil-instagram"></i></a>
            <a href="https://www.linkedin.com/in/kavindazue/" target="_blank" className="footer__social"><i className="uil uil-linkedin-alt"></i></a>
          </div>
        </div>
        <p className="footer__copy">&#169; Kavinda Sumanaweera. All rights reserved.</p>
      </div>
    </footer>
  );
}


