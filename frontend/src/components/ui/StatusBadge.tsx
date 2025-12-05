import React from 'react';
import { AppointmentStatus } from '../../types';
import { cn } from '../../lib/utils';
import { Heart } from 'lucide-react';

interface StatusBadgeProps {
    status: AppointmentStatus;
}

export const statusConfig = {
    [AppointmentStatus.Processing]: {
        label: 'Processing',
        bg: 'bg-status-processing',
        text: 'text-status-processingText',
        icon: 'bg-status-processingText',
        fillColor: '#FEF3C7'
    },
    [AppointmentStatus.NotArrived]: {
        label: 'Not arrived',
        bg: 'bg-status-notArrived',
        text: 'text-status-notArrivedText',
        icon: 'bg-status-notArrivedText',
        fillColor: '#DC2626'
    },
    [AppointmentStatus.AwaitingVitals]: {
        label: 'Awaiting vitals',
        bg: 'bg-status-awaitingVitals',
        text: 'text-status-awaitingVitalsText',
        icon: 'bg-status-awaitingVitalsText',
        fillColor: '#4F46E5'
    },
    [AppointmentStatus.AwaitingDoctor]: {
        label: 'Awaiting doctor',
        bg: 'bg-status-awaitingDoctor',
        text: 'text-status-awaitingDoctorText',
        icon: 'bg-status-awaitingDoctorText',
        fillColor: '#DBEAFE'
    },
    [AppointmentStatus.AdmittedToWard]: {
        label: 'Admitted to ward',
        bg: 'bg-status-admitted',
        text: 'text-status-admittedText',
        icon: 'bg-status-admittedText',
        fillColor: '#FFEDD5'
    },
    [AppointmentStatus.TransferredToAE]: {
        label: 'Transferred to A&E',
        bg: 'bg-status-transferred',
        text: 'text-status-transferredText',
        icon: 'bg-status-transferredText',
        fillColor: '#F3E8FF'
    },
    [AppointmentStatus.SeenDoctor]: {
        label: 'Seen doctor',
        bg: 'bg-status-seenDoctor',
        text: 'text-status-seenDoctorText',
        icon: 'bg-status-seenDoctorText',
        fillColor: '#D1FAE5'
    },
    [AppointmentStatus.Cancelled]: {
        label: 'Cancelled',
        bg: 'bg-gray-100',
        text: 'text-gray-600',
        icon: 'bg-gray-600',
        fillColor: '#F97316'
    },
    [AppointmentStatus.Completed]: {
        label: 'Completed',
        bg: 'bg-green-100',
        text: 'text-green-600',
        icon: 'bg-green-600',
        fillColor: '#D1FAE5'
    }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
    const config = statusConfig[status];

    return (
        <div className={cn('inline-flex items-center gap-2 px-3 py-1.5 rounded-md w-full justify-between', config.bg)}>
            <span className={cn('text-sm font-medium', config.text)}>{config.label}</span>
            <Heart className={cn('w-4 h-4 text-white')} fill={config.fillColor} />
        </div>
    );
};
