import React, { useState, useEffect, useRef } from 'react';
import { useAppointments } from '../hooks/useApi';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { StatusBadge, statusConfig } from '../components/ui/StatusBadge';
import { CreateAppointmentModal } from '../components/modals/CreateAppointmentModal';
import { CreatePatientModal } from '../components/modals/CreatePatientModal';
import { CreateInvoiceModal } from '../components/modals/CreateInvoiceModal';
import { PayInvoiceModal } from '../components/modals/PayInvoiceModal';
import { Plus, Search, MoreVertical, ChevronLeft, ChevronRight, Hospital } from 'lucide-react';
import { format, differenceInYears } from 'date-fns';
import { AppointmentStatus, Gender } from '../types';
import type { Appointment } from '../types';
import SortDown from '../assets/sort-down.svg';
import AppointmentsIcon from '../assets/appointments.svg';


// Helper function to calculate age from date of birth
const calculateAge = (dateOfBirth: string): number => {
    return differenceInYears(new Date(), new Date(dateOfBirth));
};

// Helper function to convert gender enum to display text
const getGenderText = (gender: Gender): string => {
    switch (gender) {
        case 0: return 'Male';
        case 1: return 'Female';
        case 2: return 'Other';
        default: return 'Unknown';
    }
};

export const RecordsPage: React.FC = () => {
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedClinic, setSelectedClinic] = useState<string>('');
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isCreatePatientModalOpen, setIsCreatePatientModalOpen] = useState(false);
    const [isCreateInvoiceModalOpen, setIsCreateInvoiceModalOpen] = useState(false);
    const [isPayInvoiceModalOpen, setIsPayInvoiceModalOpen] = useState(false);
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const datePickerRef = useRef<HTMLDivElement>(null);

    const pageSize = 20;

    const { data: appointmentsData, isLoading } = useAppointments(
        selectedDate,
        selectedClinic === 'All clinics' ? undefined : selectedClinic,
        currentPage,
        pageSize,
        sortOrder,
        searchQuery
    );

    const appointments = appointmentsData?.items || [];
    const totalCount = appointmentsData?.totalCount || 0;
    const totalPages = Math.ceil(totalCount / pageSize);

    // Click outside handler for dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setActiveMenuId(null);
            }
            if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) {
                setShowDatePicker(false);
            }
        };

        if (activeMenuId || showDatePicker) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [activeMenuId, showDatePicker]);

    // Filter appointments by search query (client-side for current page)
    // const filteredAppointments = appointments.filter((apt: Appointment) =>
    //     apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    //     apt.patientCode.toLowerCase().includes(searchQuery.toLowerCase())
    // );
    const filteredAppointments = appointments;

    const clinics = ['All clinics', 'Neurology', 'Cardiology', 'Accident & Emergency', 'Ear, Nose & Throat', 'Gastroenterology', 'Renal'];

    const handleCreateInvoice = (appointment: Appointment) => {
        setSelectedAppointment(appointment);
        setIsCreateInvoiceModalOpen(true);
        setActiveMenuId(null);
    };

    const toggleSortOrder = () => {
        setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
        setCurrentPage(1); // Reset to first page when sorting changes
    };

    return (
        <Layout>
            <style>{`
                td:first-child {
                    border-radius: 10px 0 0 10px;
                    border-left: 4px solid #ff6b35;
                }
                td:last-child {
                    border-radius: 0 10px 10px 0;
                }
            `}</style>
            <div className="max-w-7xl mx-auto px-6">
                <div className="relative mx-auto w-[34rem] items-center">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Find patient"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 w-full"
                    />
                </div>

                <div className="flex justify-between items-center mb-6">
                    <Button
                        variant="primary"
                        onClick={() => setIsCreatePatientModalOpen(true)}
                    >
                        Create patient
                        <span className="bg-white p-1 rounded-full flex items-center justify-center ml-2">
                            <Plus className="w-5 h-5 text-primary-deep" />
                        </span>
                    </Button>
                    <Button
                        variant="primary"
                        onClick={() => setIsCreateModalOpen(true)}
                    >
                        Create appointment
                        <span className="bg-white p-1 rounded-full flex items-center justify-center ml-2">
                            <Plus className="w-5 h-5 text-primary-deep" />
                        </span>
                    </Button>
                </div>

                <div className="flex justify-between items-center mb-6 mt-6">
                    <div className="flex gap-12">
                        <p className="text-primary-deep text-base font-semibold py-1.5" >Appointments</p>

                        <div className="relative">
                            <select
                                value={selectedClinic}
                                onChange={(e) => {
                                    setSelectedClinic(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="w-[8rem] font-medium px-3 py-1.5 text-base text-primary-deep bg-[#EDF0F8] border-none focus:outline-none focus:ring-none focus:ring-none"
                            >
                                {clinics.map((clinic) => (
                                    <option key={clinic} value={clinic}>
                                        {clinic}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            onClick={toggleSortOrder}
                            className="text-primary-deep font-medium flex items-center gap-2 px-3 py-1.5 text-base hover:bg-gray-100 rounded-lg"
                        >
                            <img src={SortDown} alt="Sort" className={sortOrder === 'desc' ? 'rotate-180' : ''} />
                            {/* Sort by {sortOrder === 'asc' ? 'Ascending' : 'Descending'} */}
                            Sort by
                        </button>


                    </div>

                    <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span>{(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, totalCount)} of {totalCount}</span>
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="p-1 hover:bg-gray-100 rounded disabled:opacity-50"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="p-1 hover:bg-gray-100 rounded disabled:opacity-50"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                </div>

                {isLoading ? (
                    <div className="text-center py-8">Loading appointments...</div>
                ) : (
                    <>
                        <div className="">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="">
                                    <tr>
                                        <th className="pl-8 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">#</th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">Patient information</th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">Clinic</th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">Wallet bal. (₦)</th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">
                                            <div className="flex items-center gap-2 relative">
                                                <button
                                                    onClick={() => setShowDatePicker(!showDatePicker)}
                                                    className="flex items-center gap-2 hover:text-gray-700 cursor-pointer"
                                                >
                                                    Time / Date <img src={AppointmentsIcon} alt="Appointments Icon" />
                                                </button>
                                                {showDatePicker && (
                                                    <div ref={datePickerRef} className="absolute top-full left-0 mt-2 z-20 bg-white shadow-lg rounded-lg p-2 border border-gray-200">
                                                        <Input
                                                            type="date"
                                                            value={format(selectedDate, 'yyyy-MM-dd')}
                                                            onChange={(e) => {
                                                                setSelectedDate(new Date(e.target.value));
                                                                setCurrentPage(1);
                                                                setShowDatePicker(false);
                                                            }}
                                                            className="w-auto"
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        </th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider">Status</th>
                                        <th className="px-4 py-3 text-left text-base font-semibold text-[#A6AFC2] tracking-wider"></th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white">
                                    {filteredAppointments.map((appointment, index) => {
                                        const statusInfo = statusConfig[appointment.status];
                                        const statusColor = statusInfo?.bg || '#e5e7eb';
                                        const statusColor1 = statusInfo?.text || '#e5e7eb';
                                        const getInitials = (name: string) => {
                                            return name
                                                .split(' ')
                                                .map(n => n[0])
                                                .join('')
                                                .toUpperCase()
                                                .slice(0, 2);
                                        };
                                        return (
                                            <>
                                                <tr key={appointment.id} className="hover:bg-[#DFE2E9]">
                                                    <td className="pl-8 py-4 whitespace-nowrap font-medium text-[#051438]">{index + 1}</td>
                                                    <td className="px-4 py-4 whitespace-nowrap">
                                                        <div className='flex items-center gap-3'>
                                                            <div
                                                                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm ${statusColor}`}
                                                            >
                                                                {getInitials(appointment.patientName)}
                                                            </div>
                                                            <div className="flex-1">
                                                                <div className="text-sm font-medium text-[#051438]">{appointment.patientName}</div>
                                                                <div className="text-sm text-gray-500">
                                                                    {appointment.patientCode} • {getGenderText(appointment.gender)} • {calculateAge(appointment.dateOfBirth)} years
                                                                </div>
                                                            </div>
                                                            <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${statusColor}`}>
                                                                <Hospital className="w-5 h-5 text-white" />
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 whitespace-nowrap font-medium text-[#051438]">{appointment.clinic}</td>
                                                    <td className="px-4 py-4 whitespace-nowrap font-medium text-[#051438]">
                                                        {appointment.walletBalance.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </td>
                                                    <td className="px-4 py-4 whitespace-nowrap">
                                                        <div>
                                                            <div className={`text-base font-medium ${statusColor1}`}>
                                                                {format(new Date(appointment.date), 'h:mm a')}
                                                            </div>
                                                            <div className={`text-base font-medium ${statusColor1}`}>
                                                                {format(new Date(appointment.date), 'MMM d, yyyy')}
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-4 py-4 whitespace-nowrap">
                                                        <StatusBadge status={appointment.status} />
                                                    </td>
                                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                                                        <div className="relative" ref={activeMenuId === appointment.id ? dropdownRef : null}>
                                                            <button
                                                                onClick={() => setActiveMenuId(activeMenuId === appointment.id ? null : appointment.id)}
                                                                className="p-1 hover:bg-gray-100 rounded"
                                                            >
                                                                <MoreVertical className="w-5 h-5" />
                                                            </button>

                                                            {activeMenuId === appointment.id && (
                                                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10 flex flex-col">
                                                                    {appointment.status === AppointmentStatus.NotArrived && (
                                                                        <button
                                                                            onClick={() => handleCreateInvoice(appointment)}
                                                                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-t-lg border-b border-gray-100"
                                                                        >
                                                                            Create invoice
                                                                        </button>
                                                                    )}
                                                                    <button
                                                                        onClick={() => {
                                                                            setSelectedAppointment(appointment);
                                                                            setIsPayInvoiceModalOpen(true);
                                                                            setActiveMenuId(null);
                                                                        }}
                                                                        className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 rounded-b-lg"
                                                                    >
                                                                        Pay invoice
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </td>
                                                </tr>
                                                <tr className="h-3"></tr>
                                            </>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                    </>
                )}
            </div>

            <CreateAppointmentModal
                isOpen={isCreateModalOpen}
                onClose={() => setIsCreateModalOpen(false)}
            />

            <CreatePatientModal
                isOpen={isCreatePatientModalOpen}
                onClose={() => setIsCreatePatientModalOpen(false)}
                onCreateAppointment={() => {
                    setIsCreatePatientModalOpen(false);
                    setIsCreateModalOpen(true);
                }}
            />

            {selectedAppointment && (
                <>
                    <CreateInvoiceModal
                        isOpen={isCreateInvoiceModalOpen}
                        onClose={() => {
                            setIsCreateInvoiceModalOpen(false);
                            setSelectedAppointment(null);
                        }}
                        appointmentId={selectedAppointment.id}
                        patientName={selectedAppointment.patientName}
                    />

                    <PayInvoiceModal
                        isOpen={isPayInvoiceModalOpen}
                        onClose={() => {
                            setIsPayInvoiceModalOpen(false);
                            setSelectedAppointment(null);
                        }}
                        appointmentId={selectedAppointment.id}
                        patientName={selectedAppointment.patientName}
                    />
                </>
            )}
        </Layout>
    );
};
