import { useState, useRef } from 'react';
import { Link, NavLink, Route, Routes } from 'react-router-dom';
import { projects } from './projects';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faGithub,
  faLinkedin,
  faSteam,
} from '@fortawesome/free-brands-svg-icons';
import { faCodepen } from '@fortawesome/free-brands-svg-icons';
import {
  faEnvelope,
  faExternalLinkAlt,
  faFileDownload,
  faGripLinesVertical,
} from '@fortawesome/free-solid-svg-icons';

function App() {
  const [sizerWidth, setSizerWidth] = useState(0);
  const sizerRef = useRef<HTMLDivElement>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const emailCopyTimeoutRef = useRef<number | null>(null);

  const handleCopyEmail = () => {
    const emailAddress = 'wbrueske@live.com';
    navigator.clipboard
      .writeText(emailAddress)
      .then(() => {
        setEmailCopied(true);

        if (emailCopyTimeoutRef.current) {
          window.clearTimeout(emailCopyTimeoutRef.current);
        }

        emailCopyTimeoutRef.current = window.setTimeout(() => {
          setEmailCopied(false);
        }, 1500);
      })
      .catch(() => {});
  };

  const handleSizerResize = (e: MouseEvent) => {
    setSizerWidth(e.clientX);
  };

  const handleSizerMouseDown = () => {
    if (!sizerRef.current) return;
    document.addEventListener('mousemove', handleSizerResize);
    document.addEventListener('mouseup', handleSizerMouseUp);
  };

  const handleSizerMouseUp = () => {
    document.removeEventListener('mousemove', handleSizerResize);
    document.removeEventListener('mouseup', handleSizerMouseUp);
  };

  const maxSizierWidth = window.innerWidth - 400;

  const sizerStyle =
    sizerWidth > 400
      ? sizerWidth < maxSizierWidth
        ? { width: sizerWidth + 'px' }
        : { width: maxSizierWidth + 'px' }
      : {};

  return (
    <>
      <div className='lg:flex lg:min-h-screen'>
        <div
          ref={sizerRef}
          style={sizerStyle}
          className='shrink-0 lg:h-screen lg:flex lg:justify-between'
        >
          <div className='shrink-0 lg:w-96 lg:border-r border-black'>
            <header className='gradient-primary h-48 flex flex-col items-center justify-center gap-4 border-b-2 border-black'>
              <Link
                className='hover:text-link-highlight transition-colors'
                to='/'
              >
                <h1 className='text-4xl font-semibold'>Will Brueske</h1>
              </Link>
              <ul className='flex items-center justify-center gap-2'>
                <li>
                  <a
                    className='hover:text-link-highlight transition-colors'
                    href='https://github.com/wbrueske'
                    target='_blank'
                  >
                    <FontAwesomeIcon
                      className='text-[1.6rem]'
                      icon={faGithub}
                    />
                  </a>
                </li>
                <li>
                  <a
                    className='hover:text-link-highlight transition-colors'
                    href='https://codepen.io/wbrueske/'
                    target='_blank'
                  >
                    <FontAwesomeIcon
                      className='text-[1.6rem]'
                      icon={faCodepen}
                    />
                  </a>
                </li>
                <li>
                  <a
                    className='hover:text-link-highlight transition-colors'
                    href='https://www.linkedin.com/in/will-brueske-29b80656/'
                    target='_blank'
                  >
                    <FontAwesomeIcon
                      className='text-[1.6rem]'
                      icon={faLinkedin}
                    />
                  </a>
                </li>
                <li>
                  <a
                    className='hover:text-link-highlight transition-colors'
                    href='/wbrueske-resume.pdf'
                    target='_blank'
                  >
                    <FontAwesomeIcon
                      className='text-[1.6rem]'
                      icon={faFileDownload}
                    />
                  </a>
                </li>
                <li className='relative'>
                  <button
                    type='button'
                    onClick={handleCopyEmail}
                    className='hover:text-link-highlight transition-colors cursor-pointer'
                    aria-label='Copy wbrueske@live.com to clipboard'
                    title='wbrueske@live.com'
                  >
                    <FontAwesomeIcon
                      className='text-[1.6rem]'
                      icon={faEnvelope}
                    />
                  </button>
                  <div
                    className={`absolute -top-5 left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-200 ${
                      emailCopied
                        ? 'opacity-100 -translate-y-2'
                        : 'opacity-0 translate-y-0'
                    }`}
                  >
                    <span className='text-xs bg-primary border border-primary-highlight rounded px-2 py-0.5 whitespace-nowrap'>
                      Email copied!
                    </span>
                  </div>
                </li>
              </ul>
            </header>
            <nav className='lg:h-[calc(100vh-12rem)] lg:overflow-auto sidebar-scroll'>
              <ul>
                {projects.map((project) => (
                  <li
                    key={project.title}
                    className='bg-bg-secondary border-b-2 border-black'
                  >
                    <NavLink
                      className={({ isActive }) =>
                        `flex flex-col gap-4 pt-12 px-12 pb-8 hover:bg-primary-highlight transition-colors ${
                          isActive ? 'bg-primary' : ''
                        }`
                      }
                      to={project.route}
                    >
                      <span className='text-xl font-semibold'>
                        {project.title}
                      </span>
                      <p className='text-md'>{project.description}</p>
                    </NavLink>
                    <div className='flex'>
                      {project.external && (
                        <a
                          className='flex items-center justify-center p-6 hover:bg-primary-highlight transition-colors grow'
                          href={project.external}
                          target='_blank'
                        >
                          <FontAwesomeIcon
                            className='text-xl'
                            icon={faExternalLinkAlt}
                          />
                        </a>
                      )}
                      {project.github && (
                        <a
                          className='flex items-center justify-center p-6 hover:bg-primary-highlight transition-colors grow'
                          href={project.github}
                          target='_blank'
                        >
                          <FontAwesomeIcon
                            className='text-2xl'
                            icon={faGithub}
                          />
                        </a>
                      )}
                      {project.codepen && (
                        <a
                          className='flex items-center justify-center p-6 hover:bg-primary-highlight transition-colors grow'
                          href={project.codepen}
                          target='_blank'
                        >
                          <FontAwesomeIcon
                            className='text-2xl'
                            icon={faCodepen}
                          />
                        </a>
                      )}
                      {project.steam && (
                        <a
                          className='flex items-center justify-center p-6 hover:bg-primary-highlight transition-colors grow'
                          href={project.steam}
                          target='_blank'
                        >
                          <FontAwesomeIcon
                            className='text-2xl'
                            icon={faSteam}
                          />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <button
            onMouseDown={() => handleSizerMouseDown()}
            className='hidden lg:flex items-center justify-center bg-bg-secondary w-4 border-r border-black hover:bg-bg-secondary-highlight transition-colors cursor-col-resize'
          >
            <FontAwesomeIcon
              className='text-2xl opacity-25'
              icon={faGripLinesVertical}
            />
          </button>
        </div>
        <div className='hidden h-full grow lg:flex'>
          <div className='grow'>
            <Routes>
              <Route
                path='/'
                element={
                  <div className='gradient-welcome relative h-screen'>
                    <div className='pulser' />
                  </div>
                }
              />
              {projects.map((project) => (
                <Route
                  key={project.title}
                  path={project.route}
                  element={
                    <iframe
                      className='w-full min-h-screen'
                      src={project.viewport}
                    />
                  }
                />
              ))}
              <Route
                path='*'
                element={
                  <div className='gradient-welcome h-screen flex items-center justify-center gap-4'>
                    <h2 className='text-4xl font-semibold'>404</h2>
                    <div className='w-0.5 h-8 bg-text-color' />
                    <p>Page not found.</p>
                  </div>
                }
              />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
