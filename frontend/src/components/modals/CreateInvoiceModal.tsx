import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { useCreateInvoice, useInvoiceByAppointment, useUpdateInvoice } from '../../hooks/useApi';
import { Plus, Trash2 } from 'lucide-react';
import type { CreateInvoiceDto, InvoiceItem } from '../../types';

interface CreateInvoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    appointmentId: string;
    patientName: string;
    onInvoiceCreated?: (invoiceId: string) => void;
}

export const CreateInvoiceModal: React.FC<CreateInvoiceModalProps> = ({
    isOpen,
    onClose,
    appointmentId,
    patientName,
    onInvoiceCreated
}) => {
    const { data: existingInvoice, isLoading } = useInvoiceByAppointment(appointmentId);

    const [items, setItems] = useState<InvoiceItem[]>([
        { serviceName: '', cost: 0 }
    ]);
    const [discount, setDiscount] = useState(0);

    useEffect(() => {
        if (existingInvoice) {
            setItems(existingInvoice.items.map(i => ({ serviceName: i.serviceName, cost: i.cost })));
            setDiscount(existingInvoice.discount);
        } else {
            setItems([{ serviceName: '', cost: 0 }]);
            setDiscount(0);
        }
    }, [existingInvoice, isOpen]);

    const createInvoice = useCreateInvoice();
    const updateInvoice = useUpdateInvoice();

    const addItem = () => {
        setItems([...items, { serviceName: '', cost: 0 }]);
    };

    const removeItem = (index: number) => {
        setItems(items.filter((_, i) => i !== index));
    };

    const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
        const newItems = [...items];
        newItems[index] = { ...newItems[index], [field]: value };
        setItems(newItems);
    };

    const subtotal = items.reduce((sum, item) => sum + item.cost, 0);
    const total = subtotal - discount;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validItems = items.filter(item => item.serviceName && item.cost > 0);
        if (validItems.length === 0) {
            alert('Please add at least one service');
            return;
        }

        // If updating existing invoice, only send new items
        let itemsToSend = validItems;
        if (existingInvoice) {
            itemsToSend = validItems.slice(existingInvoice.items.length);
        }

        const invoiceData: CreateInvoiceDto = {
            appointmentId,
            items: itemsToSend,
            discount: existingInvoice ? discount - existingInvoice.discount : discount
        };

        try {
            let invoiceId;
            if (existingInvoice) {
                const result = await updateInvoice.mutateAsync({
                    id: existingInvoice.id,
                    data: invoiceData
                });
                invoiceId = result.id;
            } else {
                const result = await createInvoice.mutateAsync(invoiceData);
                invoiceId = result.id;
            }

            onInvoiceCreated?.(invoiceId);
            onClose();
            // Reset form
            setItems([{ serviceName: '', cost: 0 }]);
            setDiscount(0);
        } catch (error) {
            console.error('Failed to save invoice:', error);
            alert('Failed to save invoice');
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={existingInvoice ? "Update invoice" : "Create invoice"} size="lg">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <p className="text-sm text-blue-900">
                        {existingInvoice ? 'Updating existing invoice for:' : 'Creating invoice for:'} <span className="font-semibold">{patientName}</span>
                    </p>
                </div>

                {/* Invoice Items */}
                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Services</label>
                        <Button type="button" variant="ghost" size="sm" onClick={addItem}>
                            <Plus className="w-4 h-4 mr-1" />
                            Add item
                        </Button>
                    </div>

                    {items.map((item, index) => {
                        const isExisting = existingInvoice && index < existingInvoice.items.length;
                        return (
                            <div key={index} className="flex gap-3">
                                <Input
                                    placeholder="Service name"
                                    value={item.serviceName}
                                    onChange={(e) => updateItem(index, 'serviceName', e.target.value)}
                                    className="flex-1"
                                    disabled={isExisting}
                                />
                                <Input
                                    type="number"
                                    placeholder="Cost"
                                    value={item.cost || ''}
                                    onChange={(e) => updateItem(index, 'cost', parseFloat(e.target.value) || 0)}
                                    className="w-32"
                                    disabled={isExisting}
                                />
                                {(!isExisting && items.length > 1) && (
                                    <button
                                        type="button"
                                        onClick={() => removeItem(index)}
                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Discount */}
                <Input
                    label="Total Discount (₦)"
                    type="number"
                    value={discount || ''}
                    onChange={(e) => setDiscount(parseFloat(e.target.value) || 0)}
                    placeholder="0"
                />

                {/* Summary */}
                <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium">₦{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Discount:</span>
                        <span className="font-medium text-red-600">-₦{discount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold border-t pt-2">
                        <span>Total:</span>
                        <span className="text-primary">₦{total.toLocaleString()}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="primary" disabled={createInvoice.isPending || isLoading}>
                        {createInvoice.isPending ? 'Saving...' : (existingInvoice ? 'Update invoice' : 'Create invoice')}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};
