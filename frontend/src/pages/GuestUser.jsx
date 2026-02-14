import { Link } from 'react-router-dom'


function GuestUser() {

    return(
        <div className='bg-radial from-[#b4deff] to-[#f7fbff] min-h-screen flex flex-col items-center justify-center gap-1'>
            <h1 className='font-semibold text-[45px]/14 text-center bg-gradient-to-r from-[#1469b1] to-[#532789] bg-clip-text text-transparent mx-auto max-w-170 h-auto pt-15 pb-3'>Try Singeroo Without Signing In</h1>
            <p className='italic text-[#250d41] text-center text-[18px] mb-10'>Translate common phrases into sign language instantly!</p>
            <div className="mt-15 w-full max-w-2xl h-40 rounded-xl bg-white/40 flex items-center justify-center  italic">
                Place common phrases component here.
            </div>
            <div>
            <Link to="/registration" className='mt-10 mb-20 mx-auto text-[#250d41] text-center outline-2 outline-[#250d41] flex justify-center px-4 py-3 rounded-[40px] hover:bg-gradient-to-r from-[#1469b1] to-[#532789] hover:text-white hover:outline-none'>
                Register for the full app experience →
            </Link>
            </div>
        </div>
    );
}
export default GuestUser;