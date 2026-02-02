import React, { useState, useRef, useEffect } from 'react';
import { FaChevronDown, FaCheckCircle } from 'react-icons/fa';

const countries = [
    { name: 'Uzbekistan', code: '+998', flag: '🇺🇿', mask: '00 000-00-00' },
    { name: 'Russia', code: '+7', flag: '🇷🇺', mask: '000 000-00-00' },
    { name: 'USA', code: '+1', flag: '🇺🇸', mask: '000 000-0000' },
    { name: 'Turkey', code: '+90', flag: '🇹🇷', mask: '000 000-00-00' },
    { name: 'Kazakhstan', code: '+7', flag: '🇰🇿', mask: '000 000-00-00' },
    { name: 'UAE', code: '+971', flag: '🇦🇪', mask: '0 000-00-00' },
    { name: 'UK', code: '+44', flag: '🇬🇧', mask: '0000 000000' },
    { name: 'Germany', code: '+49', flag: '🇩🇪', mask: '000 0000000' },
    { name: 'South Korea', code: '+82', flag: '🇰🇷', mask: '00-0000-0000' }
];

const PhoneInput = ({ value, onChange, placeholder, className }) => {
    const [selectedCountry, setSelectedCountry] = useState(countries[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState('');
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e) => {
        const val = e.target.value.replace(/\D/g, '');
        setPhoneNumber(val);
        if (val.length >= 7) {
            setShowConfirm(true);
        } else {
            setShowConfirm(false);
        }
        if (onChange) {
            onChange(`${selectedCountry.code} ${val}`);
        }
    };

    const handleConfirm = () => {
        setIsConfirmed(true);
        setTimeout(() => {
            setIsConfirmed(false);
            setShowConfirm(false);
        }, 3000);
    };

    return (
        <div className={`relative flex flex-col space-y-4 w-full ${className}`}>
            <div className={`flex items-center bg-white dark:bg-[#121212] border-2 transition-all duration-300 rounded-[1.5rem] px-4 py-3 ${isConfirmed ? 'border-green-500' : 'border-[#A855F7] shadow-[0_0_15px_rgba(168,85,247,0.1)]'}`}>
                {/* Country Selector */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center space-x-2 mr-4 border-r border-gray-100 dark:border-white/10 pr-4 hover:opacity-70 transition-opacity"
                    >
                        <span className="text-xl">{selectedCountry.flag}</span>
                        <FaChevronDown size={10} className="text-gray-400" />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-[#1A1A1A] border border-gray-100 dark:border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden animate-in fade-in slide-in-from-top-2">
                            {countries.map((c) => (
                                <button
                                    key={c.name}
                                    type="button"
                                    onClick={() => {
                                        setSelectedCountry(c);
                                        setIsDropdownOpen(false);
                                        setPhoneNumber('');
                                        setShowConfirm(false);
                                    }}
                                    className="flex items-center space-x-3 w-full px-5 py-3 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors text-left"
                                >
                                    <span className="text-lg">{c.flag}</span>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-gray-900 dark:text-white">{c.name}</span>
                                        <span className="text-[10px] text-gray-400">{c.code}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Dialing Code & Input */}
                <div className="flex items-center flex-grow">
                    <span className="text-sm font-medium text-gray-900 dark:text-white mr-2">{selectedCountry.code}</span>
                    <input
                        type="tel"
                        value={phoneNumber}
                        onChange={handleInputChange}
                        placeholder={selectedCountry.mask}
                        className="bg-transparent border-none outline-none text-sm font-medium text-gray-900 dark:text-white placeholder-gray-300 dark:placeholder-white/20 w-full"
                    />
                </div>
            </div>

            {/* Confirm Button / Success Message */}
            <div className="h-12 flex items-center justify-center">
                {isConfirmed ? (
                    <div className="flex items-center space-x-2 text-green-500 animate-in zoom-in duration-300">
                        <FaCheckCircle size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Successful!</span>
                    </div>
                ) : showConfirm ? (
                    <button
                        type="button"
                        onClick={handleConfirm}
                        className="w-full bg-[#A855F7] text-white py-3 rounded-2xl text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[#9333EA] transition-all transform hover:-translate-y-1 shadow-lg shadow-purple-500/20 active:scale-95 animate-in fade-in slide-in-from-bottom-2"
                    >
                        Confirm Number
                    </button>
                ) : null}
            </div>
        </div>
    );
};

export default PhoneInput;
