import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import help from '../assets/help.svg';
import SavedTranslationContainer from '../components/SavedTranslationContainer';
import { markSaved } from '../api/saved-translations';
import { getSavedTranslations } from '../api/saved-translations';
import { getRecentTranslations } from '../api/saved-translations';
import { deleteSavedTranslation } from '../api/saved-translations';

function SavedTranslations( { token }) {
    
    const [savedTranslations, setSavedTranslations] = useState([]);
    const [recentTranslations, setRecentTranslations] = useState([]);
    const [error, setError] = useState("");
    
    async function fetchRecentTranslations() {
        try {
            const data = await getRecentTranslations(token);
            setRecentTranslations(data);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    async function fetchSavedTranslations() {
        try {
            const data = await getSavedTranslations(token);
            setSavedTranslations(data);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    };

    async function handleSave(messageId) {
        try {
            await markSaved(messageId, token);
            await fetchSavedTranslations();
            await fetchRecentTranslations();
            setError("");
        }
        catch (error) {
            setError(error.message);
        }
    };

    async function handleDelete(messageId) {
        try {
            await deleteSavedTranslation(messageId, token);
            await fetchSavedTranslations();
            await fetchRecentTranslations();
            setError("");
        }
        catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        fetchRecentTranslations();
        fetchSavedTranslations();
    }, [token]);

    return (
        <div className='bg-radial from-[#68b0e9] to-[#e2ecf4] flex flex-col min-h-screen p-4 md:px-20'>
            <div className='flex justify-between items-center'>
                <h1 className='text-[25px] font-bold md:text-[35px] bg-gradient-to-r from-[#1469b1] to-[#532789] bg-clip-text text-transparent'>Saved Translations</h1>
                <Link to='/support' >
                    <img className='w-[50px]' src={help} alt="Help page icon link"/>
                </Link>
            </div>
            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}
            <div className='flex flex-col gap-4 py-12'>
                <h1 className='italic text-left text-[#073965] text-[19px] md:text-[25px]'>Past 24 hours:</h1>
                {recentTranslations.map((translation) => (
                    <SavedTranslationContainer key={translation.id} translation={translation} handleSave={handleSave} handleDelete={handleDelete} />
                ))}
            </div>
            <div className='flex flex-col gap-4 py-7'>
                <h1 className='italic text-left text-[#073965] text-[19px] md:text-[25px]'>Saved Translations:</h1>
                {savedTranslations.map((translation) => (
                    <SavedTranslationContainer key={translation.id} translation={translation} handleSave={handleSave} handleDelete={handleDelete} />
                ))}
            </div>
            
        </div>
    );
}
export default SavedTranslations;