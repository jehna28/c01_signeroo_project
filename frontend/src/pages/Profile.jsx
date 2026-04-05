import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import defaultProfile from '../assets/default-profile.svg';
import femaleProfileLight from '../assets/female-profile.svg';
import femaleProfileDark from '../assets/female-profile-dark.svg';
import maleProfileLight from '../assets/male-profile.svg';
import maleProfileDark from '../assets/male-profile-dark.svg';
import edit from '../assets/Edit.svg';
import { getProfData } from '../api/profile-data';
import { updateProfData } from '../api/profile-data';
import { requestPasswordReset } from '../api/profile-data';
import PageHeader from "../components/PageHeader";
import BackButton from '../components/BackButton';

const profile_pic_map = {
  "defaultProfile": defaultProfile,
  "femaleProfileLight": femaleProfileLight,
  "femaleProfileDark": femaleProfileDark,
  "maleProfileLight": maleProfileLight,
  "maleProfileDark": maleProfileDark,
};

function Profile( { token }) {
    const navigate = useNavigate();
    const [avatar, setAvatar] = useState(defaultProfile);
    const [avatarMenuOpen, setAvatarMenuOpen] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [region, setRegion] = useState("");
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");
    const password = "*********";
    const [editFirstName, setEditFirstName] = useState(false);
    const [editLastName, setEditLastName] = useState(false);
    const [editRegion, setEditRegion] = useState(false);
     
    async function fetchDetails() {
        const data = await getProfData(token);
        setFirstName(data.firstname || "");
        setLastName(data.lastname || "");
        setRegion(data.region || "");

        setEmail(data.email || "not provided");
        setUserName(data.username || "");
        setAvatar(profile_pic_map[data.profile_pic] || defaultProfile);
    }
     
    useEffect(() => {
        if (token) {
            fetchDetails();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);
     

    async function handlePasswordResetRequest() {
        if (!token) return;
        try {
            await requestPasswordReset(token);
            alert("Check your email for password reset link!");
        } catch (err) {
            alert("Something went wrong. Please try again later.");
            console.error(err);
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
                <div className='flex flex-wrap gap-2 justify-between'> 
                    <input
                        type="text"
                        value={field}
                        onChange={(e) => setField(e.target.value)}
                        className="text-sm outline-none md:text-base text-gray-800 px-3 py-1"
                    />
                    <button onClick={() => handleConfirm(setEditField, field, fieldName)} className='cursor-pointer text-sm md:text-base text-white bg-[#2778aa] px-4 py-1 hover:bg-sky-800 rounded-lg'>
                        Confirm
                    </button>
                </div>
            );
        } else {
            return (
                <div className='flex justify-between'>
                    <p className="text-sm md:text-base text-gray-400 px-3 py-1">{field}</p>
                    <img onClick={() => setEditField(true)} className='scale-85 cursor-pointer'src={edit}></img>
                </div>
            );
        }
    }

    return (
        <div className="flex items-start justify-center min-h-screen bg-[#c8e5ff] py-10">
            <BackButton fallbackPath="/translate" />
            <div className="flex flex-col justify-center items-center w-full px-4">
                <PageHeader
                    title="Signeroo"
                    subtitle="Manage your account settings and personal information!"
                    isLoggedIn={true}
                    profileAvatar={avatar}
                    username={userName}
                />
                {avatarMenuOpen && (
                    <div className='fixed inset-0 p-5 flex flex-wrap rounded-lg bg-blue-300 z-100 justify-center items-center overflow-y-auto overflow-x-hidden' onClick={() => setAvatarMenuOpen(false)}>
                        <div className='flex md:flex-wrap flex-col p-8 md:p-0 items-center md:flex-row rounded-lg gap-5' onClick={(e) => e.stopPropagation()}>
                            {Object.keys(profile_pic_map).map((key) => (
                                <img onClick={() => {updateData({ profile_pic : key})}} className='cursor-pointer w-[90px] md:w-[180px]' src={profile_pic_map[key]} alt="key"></img>
                            ))}
                        </div>
                    </div>
                )}
                <div className="w-full max-w-5xl bg-white/80 backdrop-blur-sm rounded-lg border border-gray-200 shadow-sm px-8 py-8">
                    <div className='flex flex-col md:p-8 p-2'>
                        <div className="flex md:flex-row flex-col justify-center items-center md:justify-start md:items-end md:gap-20 gap-5 mb-10">
                            <img className='w-[150px]' src={avatar} alt="Profile photo"></img>
                            <div className="flex flex-col gap-6 items-center md:items-start">
                                <p className='md:text-4xl text-lg font-medium'>{ firstName } { lastName }</p>
                                <button onClick={() => setAvatarMenuOpen(true)} className='cursor-pointer text-[12px] md:text-[16px] italic text-center flex justify-center px-7 py-3 rounded-xl bg-[#5b8cc9] shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 backdrop-blur-sm hover:bg-[#32619c] text-white font-medium'>
                                    <p><span className="inline-block scale-x-[-1]">✎</span> Choose Avatar</p>
                                </button>
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row md:justify-between justify-center md:gap-15 gap-5 bg-[#d8e4f0]/50 p-8 rounded-lg mb-10'>
                            <div className='flex flex-col gap-2'>
                                <p className='text-lg font-medium'>Personal Information</p>
                                <p className='text-gray-500'>Manage your basic personal details</p>
                            </div>
                            <div className='flex flex-col gap-6 w-full max-w-lg'>
                                <div className='flex flex-col gap-1'>
                                    <p className='px-1'>First Name</p>
                                    <div className="bg-white rounded-lg shadow-md p-1">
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
                                        <div className='flex justify-between flex-wrap'>
                                            <p className="text-sm md:text-base text-gray-400 px-3 py-1">{email}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-col md:flex-row md:justify-between justify-center md:gap-15 gap-5 bg-[#d8e4f0]/50 p-8 rounded-lg'>
                            <div className='flex flex-col gap-2'>
                                <p className='text-lg font-medium'>Account Details</p>
                                <p className='text-gray-500'>View and manage your login details</p>
                            </div>
                            <div className='flex flex-col gap-6 w-full max-w-lg'>
                                <div className='flex flex-col gap-1'>
                                    <p className='px-1'>Username</p>
                                    <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                                        <div className='flex justify-between flex-wrap'>
                                            <p className="text-sm md:text-base text-gray-400 px-3 py-1">{userName}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className='flex flex-col gap-1'>
                                    <p className='px-1'>Password</p>
                                    <div className="bg-white rounded-lg shadow-md p-1 w-full max-w-xl">
                                        <div className='flex justify-between'>
                                            <p className="text-sm md:text-base text-gray-400 px-3 py-1">{password}</p>
                                            <img onClick={handlePasswordResetRequest} className='scale-85 cursor-pointer'src={edit}></img>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>    
                        
                        <div className='flex flex-col pt-10'>
                            <button onClick={() => navigate("/saved-translations")} className='cursor-pointer flex-1 px-6 py-4 rounded-lg border border-gray-200 shadow-sm bg-gradient-to-r from-[#1666af] to-[#532789] text-white text-lg font-bold transition-all duration-200 hover:shadow-md hover:scale-[1.02]'>
                                View Saved Translations
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Profile;