import React from "react";

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-zinc-900 border-t border-zinc-800 mt-auto py-10 px-14">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                {/* Branding and Copyright */}
                <div className="flex flex-col items-center md:items-start gap-2">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center shadow-sm">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                        </div>
                        <span className="font-black text-white tracking-tight">Berwa Shop</span>
                    </div>
                    <p className="text-zinc-500 text-xs font-medium">
                        &copy; {currentYear} Berwa Inventory Management. All rights reserved.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="flex items-center gap-8 text-sm font-bold text-zinc-400">
                    <button className="hover:text-white transition-colors">Documentation</button>
                    <button className="hover:text-white transition-colors">Support</button>
                    <button className="hover:text-white transition-colors">Privacy Policy</button>
                </div>

                {/* App Status / Version */}
                <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-black">System Version</span>
                        <span className="text-xs font-bold text-zinc-300">v1.2.4-stable</span>
                    </div>
                    <div className="h-8 w-[1px] bg-zinc-800"></div>
                    <div className="px-3 py-1 bg-indigo-500/10 rounded-full border border-indigo-500/20 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse"></span>
                        <span className="text-[10px] font-black text-indigo-300 uppercase tracking-tighter">Cloud Sync Active</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;