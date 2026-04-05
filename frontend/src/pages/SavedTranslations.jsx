import { useState } from 'react';
import { useEffect } from 'react';
import SavedTranslationContainer from '../components/SavedTranslationContainer';
import { markSaved } from '../api/saved-translations';
import { getSavedTranslations } from '../api/saved-translations';
import { getRecentTranslations } from '../api/saved-translations';
import { deleteSavedTranslation } from '../api/saved-translations';
import Tabs from '../components/Tabs.jsx'
import PageHeader from '../components/PageHeader.jsx';
import BackButton from '../components/BackButton';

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
        async function fetchData() {
            await fetchRecentTranslations();
            await fetchSavedTranslations();
        }
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [token]);

    return (
        <div className="flex items-start justify-center min-h-screen bg-[#c8e5ff] py-10">
            <BackButton fallbackPath="/translate" />
            <div className="flex flex-col justify-center items-center w-full px-4">
                <PageHeader 
                    title="Signeroo"
                    subtitle="View your recent translations and save your favourites to replay anytime!"
                    isLoggedIn={true}
                />
                {error && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {error}
                    </div>
                )}
                <div className="max-w-5xl mx-auto w-full">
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
        </div>
    );
}
export default SavedTranslations;