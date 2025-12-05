import React from 'react';
import { Bell, User } from 'lucide-react';
import { format } from 'date-fns';
import PluralHealthLogo from '../../assets/pluralLogo.svg';
import BellIcon from '../../assets/bell.svg';

export const Header: React.FC = () => {
    const currentDate = new Date();

    return (
        <header className="bg-[#EDF0F8] border-b border-[#A6AFC2] px-6 py-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <div className="items-center">
                        <img src={PluralHealthLogo} alt="Plural Health Logo" />
                    </div>
                </div>

                <div className="flex items-center">
                    <div className="">
                        <span className="text-lg font-medium text-primary">{format(currentDate, 'dd MMMM')}</span>
                        <span className="ml-4 text-base font-medium text-primary-gray">{format(currentDate, 'hh:mm a')}</span>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <p className="text-lg font-medium text-primary">Hi Mr Daniel</p>
                    <div className="flex items-center gap-2">
                        <img src={BellIcon} alt="Bell Icon" />
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-gray-600" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
