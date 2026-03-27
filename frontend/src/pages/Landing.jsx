import { Link } from 'react-router-dom';


function Landing() {

    return(
        <div className='bg-radial from-[#b4deff] to-[#f7fbff] min-h-screen flex flex-col items-center justify-center gap-1'>
            <h1 className='font-semibold md:text-[50px]/15 text-[45px]/14 text-center bg-gradient-to-r from-[#1469b1] to-[#532789] bg-clip-text text-transparent mx-auto max-w-170 h-auto pt-15 pb-3'>Bridging Communication through Sign Language</h1>
            <p className='italic text-[#250d41] text-center md: text-[22px] text-[18px] mb-10'>Converting Speech or Text to Sign Language</p>
            <Link to="/login" className='mt-8 mb-20 mx-auto text-[#250d41] text-center outline-2 outline-[#250d41] flex justify-center px-4 py-3 rounded-[40px] hover:bg-gradient-to-r from-[#1469b1] to-[#532789] hover:text-white hover:outline-none'>
                Get Started →
            </Link>
        </div>
    );
}
export default Landing;