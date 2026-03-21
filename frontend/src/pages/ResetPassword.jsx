import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { confirmPasswordReset } from "../api/profile-data";
import help from '../assets/help.svg';
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

function ResetPassword() {
    const [newPassword, setNewPassword] = useState("");
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const token = searchParams.get("token");

        try {
            await confirmPasswordReset(token, newPassword);
            setStatus("Password updated successfully! Redirecting to back to app...");
            setTimeout(() => {
                navigate("/login");
            }, 3000);
        } catch (err) {
            setStatus("Error: Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className='bg-radial from-[#68b0e9] to-[#e2ecf4] min-h-screen flex flex-col items-center'>


        <div className="w-full mt-6">
            <PageHeader
                title="Signeroo"
                subtitle="Password Reset Page"
            />
        </div>

            <div className="w-full max-w-lg mt-16 px-4">
                <h2 className="text-2xl font-bold text-center text-[#083a66] mb-6">
                    Enter New Password Below:
                </h2>

                {status && (
                    <p className="text-center font-medium bg-[#c04848] text-white rounded-lg p-2 mb-4">
                    {status}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password"
                        className="w-full px-4 py-3 bg-white rounded-lg border-2 border-[#1a6db3] focus:outline-none focus:ring-2 focus:ring-[#1a6db3]"
                        required
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="cursor-pointer rounded-xl bg-linear-to-r from-[#6e41b6] to-[#1a6db3] text-white text-lg font-bold py-4 px-4 transition-all duration-300 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Update Password"}
                    </button>
                </form>
            </div>
        </div>
        
    );
}

export default ResetPassword;