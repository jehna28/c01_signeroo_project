import { useState } from 'react';
import { useEffect } from 'react';
import SavedTranslationContainer from '../components/SavedTranslationContainer';
import { markSaved } from '../api/saved-translations';
import { getSavedTranslations } from '../api/saved-translations';
import { getRecentTranslations } from '../api/saved-translations';
import { deleteSavedTranslation } from '../api/saved-translations';
import Tabs from '../components/Tabs.jsx'
import PageHeader from '../components/PageHeader.jsx';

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
        <div className='bg-[#c8e5ff] flex flex-col min-h-screen pt-8 p-4 md:px-20'>
            <PageHeader title={"History & Favourites"} subtitle={"View Recent translations and save them to replay them later"} isLoggedIn={true}/>
            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}
            <div className='max-w-5xl mx-auto w-full'>
                <Tabs tabsItems={[
                    {
                        label: "Recent",
                        content: 
                            (recentTranslations.map((translation) => (
                                <SavedTranslationContainer key={translation.id} translation={translation} handleSave={handleSave} handleDelete={handleDelete} />
                            )))
                    },
                    {
                        label: "Saved",
                        content:
                            (savedTranslations.map((translation) => (
                                <SavedTranslationContainer key={translation.id} translation={translation} handleSave={handleSave} handleDelete={handleDelete} />
                            )))
                    }]}>   
                </Tabs>
            </div>
            
        </div>
    );
}
export default SavedTranslations;