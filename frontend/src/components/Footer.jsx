import logo from '../assets/logo-footer.svg';
import linkedIn from '../assets/linkedIn-icon.svg';
import instagram from '../assets/insta-icon.svg';
import facebook from '../assets/facebook-icon.svg';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export function Footer() {
    const [active, setActive] = useState(window.location.pathname || '/');
    const quicklinks = [
        { link: '/about', label: 'About'},
        { link: '/product', label: 'Product'},
        { link: '/support', label: 'Support'},
        { link: '/contact', label: 'Contact'},
    ];
    const items = quicklinks.map((link) => (
        <Link
            key={link.label}
            to={link.link}
            data-active={active === link.link}
            onClick={() => {
                setActive(link.link);
            }}
        >
            {link.label}
        </Link>
    ));

    return(
        <footer>
            <div className='bg-[#2c72ae] text-[#ede7e7] py-10 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-0'>
                <div className='text-[#ede7e7] italic flex flex-col items-center text-center md:items-start md:text-left'>
                    <Link 
                        to="/landing" key="/landing" data-active={active === '/landing'}
                        onClick={() => {
                            setActive('/landing');
                        }}  
		            >
                        <img className='w-[180px]' src={logo} alt="logo"/>
                    </Link>
                    <p className='max-w-[300px] h-auto'>A modern platform designed to support accessibility in mind</p>
                    <div className='flex mt-4 gap-5'>
                        {/*Need to add proper links here */}
                        <a href="/" >
                            <img className='w-[30px]' src={linkedIn} alt="linkedIn-icon"/>
                        </a>
                        <a href="/" >
                            <img className='w-[30px]' src={instagram} alt="insta-icon"/>
                        </a>
                        <a href="/" >
                            <img className='w-[30px]' src={facebook} alt="facebook-icon"/>
                        </a>
                    </div>
                </div>
                <nav className='flex flex-col items-center gap-3'>
                    {items}
                </nav>
                <div className='flex flex-col gap-4 text-center items-center'>
                    <h1 className='text-3xl font-medium'>Join Us</h1>
                    <p className='italic text-[#ede7e7]'> Get accessibility tips in your inbox </p>
                    <div className='scale-75 flex bg-white rounded-lg p-1 shadow-md'>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className='text-sm md:text-base text-[#8f8686] px-3 py-2 italic outline-none focus:text-black'
                        />
                        <button className='text-sm md:text-base text-white bg-[#2778aa] px-4 py-2 hover:bg-sky-800 rounded-lg'>
                            Submit
                        </button>
                    </div>
                </div>
            </div>
            <div className='bg-[#0e3f69] text-white italic text-center text-lg p-6' >
                © Copyright DeafTouch 2026
            </div>
        </footer>

    );
}