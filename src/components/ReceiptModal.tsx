/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Fee, Student, Organization } from '../types/erp';
import { Download, CheckCircle, Printer, X } from 'lucide-react';

interface ReceiptModalProps {
  fee: Fee;
  student: Student;
  organization: Organization;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ fee, student, organization, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-150 animate-in fade-in-50 zoom-in-95 duration-200">
        
        {/* Header - Non printable control */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-100 bg-slate-50 print:hidden">
          <span className="font-semibold text-slate-800 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            Official Fee Receipt
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-150 rounded-lg transition"
              title="Print Receipt"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-150 rounded-lg transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Receipt Content Body */}
        <div id="printable-receipt" className="p-8 print:p-0 bg-white text-slate-800">
          <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-6">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">{organization.name}</h1>
              <p className="text-xs text-slate-500 font-mono mt-1">{organization.address}</p>
              <span className="inline-block px-2.5 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-full uppercase tracking-wider mt-2 print:hidden">
                {organization.code} HOSTEL SYSTEM
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block">Receipt Number</span>
              <span className="text-sm font-bold font-mono text-indigo-600 block mt-0.5">{fee.receiptNumber}</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mt-3">Date Paid</span>
              <span className="text-xs font-semibold text-slate-700 block mt-0.5">{fee.paidDate}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-xs bg-slate-50 p-4 rounded-xl print:bg-white print:border print:border-slate-200">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block">Issued To</span>
              <span className="font-bold text-slate-800 text-sm block mt-0.5">{student.name}</span>
              <span className="text-slate-500 font-mono mt-0.5 block">Roll: {student.rollNumber}</span>
              <span className="text-slate-500 block mt-0.5">{student.email}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block">Payment Mode</span>
              <span className="font-semibold text-slate-700 block mt-0.5">{fee.paymentMethod || 'E-TRANSFER'}</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold block mt-3">Status</span>
              <span className="inline-flex items-center text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded text-[10px] mt-0.5">
                SUCCESSFUL / PAID
              </span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Itemized Particulars</h3>
            <div className="border border-slate-100 rounded-xl overflow-hidden text-xs">
              <div className="grid grid-cols-3 bg-slate-50 p-3 font-semibold text-slate-600 border-b border-slate-100">
                <div className="col-span-2">Description</div>
                <div className="text-right">Amount</div>
              </div>
              <div className="grid grid-cols-3 p-4 border-b border-slate-100">
                <div className="col-span-2">
                  <span className="font-semibold text-slate-800">{fee.title}</span>
                  <p className="text-[10px] text-slate-500 mt-0.5">Hostel Residential Rent & Maintenance Levy</p>
                </div>
                <div className="text-right font-mono font-medium text-slate-800">₹{fee.amount.toFixed(2)}</div>
              </div>
              <div className="grid grid-cols-3 bg-slate-50 p-4 font-bold text-slate-800">
                <div className="col-span-2 text-right text-slate-500">Total Paid:</div>
                <div className="text-right font-mono text-indigo-700 text-sm">₹{fee.amount.toFixed(2)}</div>
              </div>
            </div>
          </div>

          {/* Verification terms */}
          <div className="border-t border-slate-100 pt-6 text-center text-[10px] text-slate-400">
            <p>This is a computer-generated receipt, validly authenticated under the ERP Hostel Management regulations.</p>
            <p className="mt-1">For any queries, contact your administrator at <strong>admin@{organization.code.toLowerCase()}.edu</strong></p>
          </div>
        </div>

        {/* Footer actions - non printable */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3 print:hidden">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-300 transition"
          >
            Close Window
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-medium hover:bg-indigo-700 transition flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Copy
          </button>
        </div>

      </div>
    </div>
  );
};
