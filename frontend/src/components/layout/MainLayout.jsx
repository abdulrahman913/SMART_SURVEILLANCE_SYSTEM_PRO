import React from 'react';
import Sidebar from '../Sidebar';

const MainLayout = ({ children }) => {
    return (
        <div className="flex h-screen bg-dark-bg text-dark-text overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto custom-scrollbar relative">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-500/5 rounded-full blur-[100px] -z-10" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple/5 rounded-full blur-[100px] -z-10" />

                <div className="container mx-auto p-4 md:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
