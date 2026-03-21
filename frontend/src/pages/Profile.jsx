import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import help from '../assets/help.svg';
import defaultProfile from '../assets/default-profile.svg';
import femaleProfile from '../assets/profile-photo.svg';
import edit from '../assets/Edit.svg';
import maleProfile from '../assets/male.PNG';
import { getProfData } from '../api/profile-data';
import { updateProfData } from '../api/profile-data';
import { requestPasswordReset } from '../api/profile-data';

const profile_pic_map = {
  "defaultProfile": defaultProfile,
  "femaleProfile": femaleProfile,
  "maleProfile": maleProfile
}

function Profile( { token }) {
    const navigate = useNavigate();
    const [avatar, setAvatar] = useState(defaultProfile);
    const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [region, setRegion] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("***");
    const [editFirstName, setEditFirstName] = useState(false);
    const [editLastName, setEditLastName] = useState(false);
    const [editRegion, setEditRegion] = useState(false);
     
    async function fetchDetails() {
        const data = await getProfData(token);
        setFirstName(data.firstname || "");
        setLastName(data.lastname || "");
        setRegion(data.region || "");

        setEmail(data.email || "not provided");
        setAvatar(profile_pic_map[data.profile_pic] || defaultProfile);
    }

    useEffect(() => {
        if (token) {
            fetchDetails();
        }
    }, [token]);

    async function handlePasswordResetRequest() {
        if (!token) return;
        try {
            await requestPasswordReset(token);
            alert("Check your email for password reset link!");
        } catch (err) {
            alert("Something went wrong. Please try again later.");
            consoler.error(err);
        }
    }

    async function updateData(updatedfield) {
        try {
            await updateProfData(token, updatedfield);
            await fetchDetails();
            setAvatarMenuOpen(false);
        }
        catch (err) {
            console.error("error while storing updated profile info", err);
        }
    }

    async function handleConfirm(setEditField, field, fieldName) {
        try {
            const updateObject = { [fieldName]: field };
            await updateData(updateObject);
            setEditField(false);
        } catch (err) {
            console.error("Error in handleConfirm:", err);
        }
    }

    function displayRows(editField, setField, setEditField, field, fieldName) {
        if (editField) {
            return (
                <div className='flex justify-between'> 
                    <input
                        type="text"
                        value={field}
                        onChange={(e) => setField(e.target.value)}
                        className="text-sm outline-none md:text-base text-gray-800 px-3 py-1"
                    />
                    <button onClick={() => handleConfirm(setEditField, field, fieldName)} className='text-sm md:text-base text-white bg-[#2778aa] px-4 py-1 hover:bg-sky-800 rounded-lg'>
                        Confirm
                    </button>
                </div>
            );
        } else {
            return (
                <div className='flex justify-between'>
                    <p className="text-sm md:text-base text-gray-400 px-3 py-1">{field}</p>
                    <img onClick={() => setEditField(true)} className='scale-85'src={edit}></img>
                </div>
            );
        }
    }

    return (
        <div className='bg-radial from-[#68b0e9] to-[#e2ecf4]'>
            <div className='flex justify-between items-center p-4 md:px-20'>
                <h1 className='text-[25px] font-bold md:text-[35px] bg-gradient-to-r from-[#1469b1] to-[#532789] bg-clip-text text-transparent'>Profile Page</h1>
                <Link to='/support' >
                    <img className='w-[50px]' src={help} alt="Help page icon link"/>
                </Link>
            </div>
            <div className='relative flex flex-col md:flex-row items-center md:items-start p-4 md:pl-25 gap-10 md:gap-55'>
                <div className='flex flex-col justify-center items-center gap-6'>
                    <img className='w-[150px]' src={avatar} alt="Profile photo"></img>
                    <button onClick={() => setAvatarMenuOpen(true)} className='text-[12px] md:text-[14px] italic text-center flex justify-center px-7 py-3 rounded-[15px] bg-[#0e3f69] text-white hover:bg-gradient-to-r from-[#1469b1] to-[#532789] cursor-pointer'>
                        <p><span className="inline-block scale-x-[-1]">✎</span> Change avatar</p>
                    </button>
                </div>
                {avatarMenuOpen && (
                    <div className='absolute inset-0 p-5 rounded-lg flex bg-blue-300 z-50 justify-center items-center' onClick={() => setAvatarMenuOpen(false)}>
                        <div className='flex flex-col p-8 md:p-0 items-center md:flex-row rounded-lg gap-5' onClick={(e) => e.stopPropagation()}>
                            <img onClick={() => {updateData({ profile_pic : "defaultProfile"}); setAvatarMenuOpen(false)}} className='w-[90px] md:w-[180px]' src={defaultProfile} alt="Default Profile photo"></img>
                            <img onClick={() => {updateData({ profile_pic : "femaleProfile"}); setAvatarMenuOpen(false)}} className='w-[120px] md:w-[250px]' src={femaleProfile} alt="Profile photo of female"></img>
                            <img onClick={() => {updateData({ profile_pic : "maleProfile"}); setAvatarMenuOpen(false)}} className='w-[90px] md:w-[185px]' src={maleProfile} alt="Profile photo of female"></img>
                        </div>
                    </div>
                )}
                <div className='flex flex-col gap-6 w-full max-w-lg'>
                    <div className='flex flex-col gap-1'>
                        <p className='px-1'>First Name</p>
                        <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                            {displayRows(editFirstName, setFirstName, setEditFirstName, firstName, "firstname")}
                        </div>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <p className='px-1'>Last Name</p>
                        <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                            {displayRows(editLastName, setLastName, setEditLastName, lastName, "lastname")}
                        </div>
                    </div>

                    <div className='flex flex-col gap-1'>
                        <p className='px-1'>Region</p>
                        <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                            {displayRows(editRegion, setRegion, setEditRegion, region, "region")}
                        </div>
                    </div>
                    
                    <div className='flex flex-col gap-1'>
                        <p className='px-1'>Email</p>
                        <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                            <div className='flex justify-between'>
                                <p className="text-sm md:text-base text-gray-400 px-3 py-1">{email}</p>
                            </div>
                        </div>
                    </div>
                    {/* ToDO: Implement password change functionality */}
                    <div className='flex flex-col gap-1'>
                        <p className='px-1'>Password</p>
                        <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                            <div className='flex justify-between'>
                                <p className="text-sm md:text-base text-gray-400 px-3 py-1">{password}</p>
                                <img onClick={handlePasswordResetRequest} className='scale-85'src={edit}></img>
                            </div>
                        </div>
                    </div>
                    
                    <div className='flex flex-col pt-4 pb-8'>
                        <button onClick={() => navigate("/saved-translations")} className='font-semibold bg-gradient-to-r from-[#7c31b5] to-[#1469b1] p-4 rounded-lg text-white hover:bg-linear-to-r hover:from-[#0e3f69] hover:to-[#58158a] hover:text-white'>
                            View and Replay Saved Translations
                        </button>
                    </div>
                </div>  
            </div>
            
        </div>
    );
}
export default Profile;