import { createElement } from 'react'
import mainLogo from '../../assets/main-icon.png'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from 'react-icons/fa'

const footerLinks = {
  Explore: ['Movies', 'Events', 'Plays', 'Sports'],
  Company: ['About Us', 'Contact Us', 'Careers', 'Offers'],
  Support: ['Help Center', 'Terms & Conditions', 'Privacy Policy', 'Refund Policy'],
}

const socialLinks = [
  { label: 'Facebook', icon: FaFacebookF },
  { label: 'Instagram', icon: FaInstagram },
  { label: 'Twitter', icon: FaTwitter },
  { label: 'YouTube', icon: FaYoutube },
  { label: 'LinkedIn', icon: FaLinkedinIn },
]

const Footer = () => {
  return (
    <footer className='bg-gray-900 text-gray-300'>
      <div className='mx-auto grid max-w-screen-xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]'>
        <div>
          <img src={mainLogo} alt='BookMyShow logo' className='h-10 w-auto object-contain' />
          <p className='mt-4 max-w-sm text-sm leading-6 text-gray-400'>
            Your one-stop destination for discovering and booking movies, events, plays,
            sports, and unforgettable experiences across Nepal.
          </p>
          <div className='mt-6 flex items-center gap-3'>
            {socialLinks.map(({ label, icon }) => (
              <a
                key={label}
                href='#'
                aria-label={label}
                className='flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-pink-500 hover:text-white'
              >
                {createElement(icon)}
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h2 className='text-sm font-semibold uppercase tracking-wider text-white'>{heading}</h2>
            <ul className='mt-4 space-y-3'>
              {links.map((link) => (
                <li key={link}>
                  <a href='#' className='text-sm text-gray-400 transition hover:text-pink-400'>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className='border-t border-gray-800'>
        <div className='mx-auto flex max-w-screen-xl flex-col gap-2 px-4 py-5 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between'>
          <p>© {new Date().getFullYear()} BookMyShow. All rights reserved.</p>
          <p>Made for memorable moments, from first search to final applause.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
