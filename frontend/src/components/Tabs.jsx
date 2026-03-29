import { useState } from "react";

function Tabs({ tabsItems }) {
    const [activeTab, setActiveTab] = useState(tabsItems[0].label);

    const setClassName = (isActive) => {
        if (isActive) {
            return "rounded-full bg-[#5b8cc9] text-white font-semibold py-2 px-7 cursor-pointer"
        } else {
            return "rounded-full bg-white/75 text-gray-800 font-semibold py-2 px-7 cursor-pointer"
        }
    };

    return (
        <div className="pt-8">
            <div className="justify-start bg-white/75 inline-flex flex-wrap gap-4 p-1 rounded-full w-auto border-none">
                {tabsItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => setActiveTab(item.label)}
                        className={setClassName(activeTab === item.label)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
            <div className="mt-2">
                {tabsItems.map((item) => (
                    <div
                        key={item.label}
                        className={activeTab === item.label ? 'block' : 'hidden'}
                    >

                        {item.content.length === 0 ? (
                            <div className="pt-10 flex items-center justify-center">
                                <p className="text-gray-500 text-lg">No {item.label} translations available</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4 py-7">
                                {item.content}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Tabs;