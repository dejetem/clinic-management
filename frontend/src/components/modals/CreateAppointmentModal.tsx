import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useCreateAppointment, usePatients } from '../../hooks/useApi';
import type { CreateAppointmentDto } from '../../types';
import { Search } from 'lucide-react';

interface CreateAppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const CreateAppointmentModal: React.FC<CreateAppointmentModalProps> = ({
    isOpen,
    onClose
}) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPatientId, setSelectedPatientId] = useState('');
    const [clinic, setClinic] = useState('');
    const [appointmentType, setAppointmentType] = useState('Walk-in');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [time, setTime] = useState('09:00');

    const { data: patients = [] } = usePatients(searchQuery);
    const createAppointment = useCreateAppointment();

    const clinics = ['Neurology', 'Cardiology', 'Accident & Emergency', 'Ear, Nose & Throat', 'Gastroenterology', 'Renal'];
    const appointmentTypes = ['Walk-in', 'Referral', 'Consult', 'Follow-up', 'For Medical Exam'];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!selectedPatientId || !clinic) {
            alert('Please select a patient and clinic');
            return;
        }

        const appointmentData: CreateAppointmentDto = {
            patientId: selectedPatientId,
            clinic,
            type: appointmentType,
            date: `${date}T${time}:00`
        };

        try {
            await createAppointment.mutateAsync(appointmentData);
            onClose();
            // Reset form
            setSelectedPatientId('');
            setClinic('');
            setSearchQuery('');
        } catch (error) {
            console.error('Failed to create appointment:', error);
            alert('Failed to create appointment');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add new appointment" size="lg">
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                {/* Patient Search */}
                <div>
                    {/* <Input
                        // label="Find patient"
                        type="text"
                        placeholder="Find patient"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    /> */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <Input
                            type="text"
                            placeholder="Find patient"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 w-full"
                        />
                    </div>
                    {searchQuery && patients.length > 0 && (
                        <div className="mt-2 border border-gray-200 rounded-lg max-h-40 overflow-y-auto">
                            {patients.slice(0, 5).map((patient) => (
                                <button
                                    key={patient.id}
                                    type="button"
                                    onClick={() => {
                                        setSelectedPatientId(patient.id);
                                        setSearchQuery(`${patient.firstName} ${patient.lastName} (${patient.patientCode})`);
                                    }}
                                    className="w-full px-3 py-2 text-left hover:bg-gray-50 border-b last:border-b-0"
                                >
                                    <div className="font-medium">{patient.firstName} {patient.lastName}</div>
                                    <div className="text-sm text-gray-500">{patient.patientCode}</div>
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Clinic */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Clinic</label>
                    <select
                        value={clinic}
                        onChange={(e) => setClinic(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        required
                    >
                        <option value="">Select clinic</option>
                        {clinics.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                {/* Appointment Type */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Appointment type</label>
                    <select
                        value={appointmentType}
                        onChange={(e) => setAppointmentType(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                        {appointmentTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                    <Input
                        label="Time"
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        required
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary" disabled={createAppointment.isPending}>
                        {createAppointment.isPending ? 'Creating...' : 'Create appointment'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
