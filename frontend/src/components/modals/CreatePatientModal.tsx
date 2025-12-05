import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useCreatePatient } from '../../hooks/useApi';
import type { CreatePatientDto, Gender } from '../../types';

interface CreatePatientModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreateAppointment?: () => void;
}

export const CreatePatientModal: React.FC<CreatePatientModalProps> = ({
    isOpen,
    onClose,
    onCreateAppointment
}) => {
    const [formData, setFormData] = useState({
        firstName: '',
        middleName: '',
        lastName: '',
        dateOfBirth: '',
        gender: 0 as Gender,
        genderChanged: false,
        phoneNumber: '',
        photoUrl: ''
    });
    const [action, setAction] = useState<'close' | 'createAppointment'>('close');

    const createPatient = useCreatePatient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.firstName || !formData.lastName || !formData.dateOfBirth || !formData.phoneNumber) {
            alert('Please fill in all required fields');
            return;
        }

        const patientData: CreatePatientDto = {
            firstName: formData.firstName,
            middleName: formData.middleName || undefined,
            lastName: formData.lastName,
            dateOfBirth: formData.dateOfBirth,
            gender: formData.gender,
            phoneNumber: formData.phoneNumber,
            photoUrl: formData.photoUrl || undefined
        };

        try {
            await createPatient.mutateAsync(patientData);

            // Reset form
            setFormData({
                firstName: '',
                middleName: '',
                lastName: '',
                dateOfBirth: '',
                gender: 0,
                genderChanged: false,
                phoneNumber: '',
                photoUrl: ''
            });

            if (action === 'createAppointment' && onCreateAppointment) {
                onCreateAppointment();
            } else {
                onClose();
            }
        } catch (error) {
            console.error('Failed to create patient:', error);
            alert('Failed to create patient');
        }
    };

    const handleChange = (field: string, value: string | number | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Add new patient" size="lg">
            <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-sm font-medium text-[#677597]">Fill in the patient information in the fields provided below</p>

                {/* Name Fields */}
                <div className="grid grid-cols-3 gap-4">
                    <Input
                        // label="First name"
                        type="text"
                        placeholder="First name"
                        value={formData.firstName}
                        onChange={(e) => handleChange('firstName', e.target.value)}
                        required
                    />
                    <Input
                        // label="Middle name"
                        type="text"
                        placeholder="Middle name"
                        value={formData.middleName}
                        onChange={(e) => handleChange('middleName', e.target.value)}
                    />
                    <Input
                        // label="Last name"
                        type="text"
                        placeholder="Last name"
                        value={formData.lastName}
                        onChange={(e) => handleChange('lastName', e.target.value)}
                        required
                    />
                </div>

                {/* Date of Birth, Gender, Phone */}
                <div className="grid grid-cols-3 gap-4">
                    <Input
                        // label="Date of birth"
                        type="text"
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) => (e.target.type = "text")}
                        placeholder="Date of birth"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                        required
                    />
                    <div>
                        {/* <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label> */}
                        <select
                            value={formData.gender === 0 && !formData.genderChanged ? "" : formData.gender}
                            onChange={(e) => {
                                handleChange('gender', parseInt(e.target.value));
                                handleChange('genderChanged', true);
                            }}
                            className={`w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${(!formData.genderChanged && formData.gender === 0) ? 'text-gray-400' : 'text-gray-900'
                                }`}
                            required
                        >
                            <option value="" disabled selected hidden>Gender</option>
                            <option value={0}>Male</option>
                            <option value={1}>Female</option>
                            <option value={2}>Other</option>
                        </select>
                    </div>
                    <Input
                        // label="Phone number"
                        type="tel"
                        placeholder="Phone number"
                        value={formData.phoneNumber}
                        onChange={(e) => handleChange('phoneNumber', e.target.value)}
                        required
                    />
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        type="submit"
                        variant="ghost"
                        className='text-[#6658F4] border-[#6658F4] border-[1px]'
                        onClick={() => setAction('close')}
                        disabled={createPatient.isPending}
                    >
                        {createPatient.isPending ? 'Creating...' : 'Save & close'}
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        onClick={() => setAction('createAppointment')}
                        disabled={createPatient.isPending}
                    >
                        {createPatient.isPending ? 'Please wait...' : 'Create appointment'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
