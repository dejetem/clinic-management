import React from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { usePayInvoice, useInvoiceByAppointment, useUpdateAppointmentStatus } from '../../hooks/useApi';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { AppointmentStatus } from '../../types';

interface PayInvoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    appointmentId: string;
    patientName: string;
}

export const PayInvoiceModal: React.FC<PayInvoiceModalProps> = ({
    isOpen,
    onClose,
    appointmentId,
    patientName
}) => {
    const { data: invoice, isLoading: isLoadingInvoice } = useInvoiceByAppointment(appointmentId);
    const payInvoice = usePayInvoice();
    const updateStatus = useUpdateAppointmentStatus();

    const handlePay = async () => {
        if (!invoice) return;

        try {
            await payInvoice.mutateAsync(invoice.id);
            await updateStatus.mutateAsync({
                id: appointmentId,
                status: AppointmentStatus.AwaitingVitals
            });
            alert('Payment successful!');
            onClose();
        } catch (error: any) {
            console.error('Payment failed:', error);
            alert(error.response?.data || 'Payment failed. Please check wallet balance.');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Pay invoice" size="md">
            <div className="space-y-6">
                {isLoadingInvoice ? (
                    <div className="text-center py-4">Loading invoice...</div>
                ) : !invoice ? (
                    <div className="text-center py-4 text-gray-500">
                        <AlertCircle className="w-12 h-12 mx-auto mb-2 text-gray-400" />
                        No invoice found for this appointment.
                    </div>
                ) : (
                    <>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-2" />
                            <p className="text-sm text-green-900">
                                Payment will be deducted from patient's wallet
                            </p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Patient:</span>
                                <span className="font-medium">{patientName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600">Amount:</span>
                                <span className="font-semibold text-2xl text-primary">₦{invoice.totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="text-sm text-gray-500 mt-2">
                                <p className="font-medium mb-1">Items:</p>
                                <ul className="list-disc pl-4 space-y-1">
                                    {invoice.items.map((item, idx) => (
                                        <li key={idx}>{item.serviceName} - ₦{item.cost.toLocaleString()}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                            <p className="text-sm text-yellow-900">
                                ⚠️ This action cannot be undone. Please confirm the payment amount.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end gap-3 pt-4">
                            <Button type="button" variant="ghost" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button
                                type="button"
                                variant="primary"
                                onClick={handlePay}
                                disabled={payInvoice.isPending || updateStatus.isPending}
                            >
                                {payInvoice.isPending || updateStatus.isPending ? 'Processing...' : 'Confirm payment'}
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </Modal>
    );
};
