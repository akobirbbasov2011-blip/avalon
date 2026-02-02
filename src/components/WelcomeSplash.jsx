import React, { useEffect, useState } from 'react';

const WelcomeSplash = ({ userName, onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        // Logo animation duration
        const animationTimer = setTimeout(() => {
            setIsAnimating(false);
        }, 2000);

        // Fade out and complete
        const fadeTimer = setTimeout(() => {
            setIsVisible(false);
        }, 4500);

        const completeTimer = setTimeout(() => {
            onComplete();
        }, 5000);

        return () => {
            clearTimeout(animationTimer);
            clearTimeout(fadeTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    if (!isVisible) return null;

    return (
        <div className={`fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-avalon-accent/10 rounded-full blur-[120px] animate-pulse"></div>
                <div
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] animate-pulse"
                    style={{ animationDelay: '1s' }}
                ></div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center space-y-8">
                {/* Logo with animation */}
                <div className={`transform transition-all duration-1000 ${isAnimating ? 'scale-0 rotate-180 opacity-0' : 'scale-100 rotate-0 opacity-100'}`}>
                    <img
                        src="/logo.png"
                        alt="AVALON"
                        className="h-24 md:h-32 w-auto object-contain drop-shadow-2xl"
                    />
                </div>

                {/* Welcome text */}
                <div
                    className={`text-center space-y-4 transform transition-all duration-1000 ${isAnimating ? 'translate-y-8 opacity-0' : 'translate-y-0 opacity-100'}`}
                    style={{ transitionDelay: '300ms' }}
                >
                    <h1 className="text-4xl md:text-6xl font-extralight text-white uppercase tracking-[0.3em]">
                        Xush kelibsiz
                    </h1>
                    {userName && (
                        <p className="text-xl md:text-2xl font-light text-avalon-accent tracking-[0.2em]">
                            {userName}
                        </p>
                    )}
                </div>

                {/* Loading indicator */}
                <div
                    className={`flex space-x-2 transition-all duration-1000 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}
                    style={{ transitionDelay: '500ms' }}
                >
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '100ms' }}></div>
                    <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '200ms' }}></div>
                </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
        </div>
    );
};

export default WelcomeSplash;
