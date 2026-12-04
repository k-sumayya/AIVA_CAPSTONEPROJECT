import React, { useState, useEffect } from 'react';
import {
  X,
  ShieldCheck,
  User,
  Building2,
  Landmark,
  PackageCheck,
  CheckCircle2,
  Send,
} from 'lucide-react';

const PRODUCT_CATEGORY_OPTIONS = [
  'Ceramics',
  'Woven Goods',
  'Block Print',
  'Textiles',
  'Woodwork',
  'Metalcraft',
];

const SELLER_TYPES = [
  'Individual Artisan',
  'Sole Proprietorship',
  'Partnership',
  'SHG / Cooperative',
  'Private Limited',
];

/**
 * SellerVerificationModal Component
 * Multi-section KYC & Compliance form for Seller Verification:
 * 1. Personal Information (+ Mobile/Email OTP)
 * 2. Business Information (Studio, Type, Address, PAN, GSTIN)
 * 3. Bank Account Verification (Holder, Account No, IFSC, Verify)
 * 4. Product & Compliance Details (Categories, Role, Licences, Declaration)
 */
export default function SellerVerificationModal({
  isOpen,
  onClose,
  existingVerification,
  defaultName = '',
  defaultEmail = '',
  defaultStudio = '',
  onSubmitVerification,
}) {
  const [form, setForm] = useState({
    fullLegalName: defaultName,
    mobileNumber: '',
    mobileOtpSent: false,
    mobileOtp: '',
    mobileVerified: false,
    email: defaultEmail,
    emailOtpSent: false,
    emailOtp: '',
    emailVerified: false,
    dateOfBirth: '',

    businessName: defaultStudio,
    sellerType: 'Individual Artisan',
    businessAddress: '',
    panNumber: '',
    gstin: '',

    accountHolderName: defaultName,
    accountNumber: '',
    ifscCode: '',
    bankVerified: false,

    productCategories: ['Ceramics'],
    makerRole: 'Artisan',
    applicableLicences: '',
    declarationAccepted: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (existingVerification) {
      setForm((prev) => ({
        ...prev,
        ...existingVerification,
        mobileOtpSent: false,
        emailOtpSent: false,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        fullLegalName: prev.fullLegalName || defaultName,
        email: prev.email || defaultEmail,
        businessName: prev.businessName || defaultStudio,
        accountHolderName: prev.accountHolderName || defaultName,
      }));
    }
  }, [isOpen, existingVerification, defaultName, defaultEmail, defaultStudio]);

  if (!isOpen) return null;

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleCategory = (cat) => {
    setForm((prev) => {
      const exists = prev.productCategories.includes(cat);
      return {
        ...prev,
        productCategories: exists
          ? prev.productCategories.filter((c) => c !== cat)
          : [...prev.productCategories, cat],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.declarationAccepted) return;

    setIsSubmitting(true);
    try {
      await onSubmitVerification(form);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col border border-[#EFE9DE] shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#142234] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-semibold text-lg">
                  Seller Verification
                </h3>
                {existingVerification?.status && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {existingVerification.status}
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-300">
                Complete KYC &amp; bank details to earn the Verified Maker badge
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-stone-300 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          
          {/* 1. PERSONAL INFORMATION */}
          <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-4">
            <div className="flex items-center gap-2 border-b border-[#FAF5EC] pb-2.5">
              <User className="w-4 h-4 text-[#A8422B]" />
              <h4 className="font-serif font-semibold text-base text-[#1F2429]">
                1. Personal Information
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Full Legal Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.fullLegalName}
                  onChange={(e) => updateField('fullLegalName', e.target.value)}
                  placeholder="As per PAN / Aadhaar"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  required
                  value={form.dateOfBirth}
                  onChange={(e) => updateField('dateOfBirth', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>
            </div>

            {/* Mobile Number + OTP */}
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F]">
                Mobile Number + OTP *
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="tel"
                  required
                  value={form.mobileNumber}
                  onChange={(e) => {
                    updateField('mobileNumber', e.target.value);
                    updateField('mobileVerified', false);
                  }}
                  placeholder="+91 98765 43210"
                  className="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
                {form.mobileVerified ? (
                  <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateField('mobileOtpSent', true)}
                    className="px-3.5 py-2 rounded-xl bg-[#142234] hover:bg-[#1B2F49] text-white text-xs font-semibold transition-colors"
                  >
                    {form.mobileOtpSent ? 'Resend OTP' : 'Send OTP'}
                  </button>
                )}
              </div>

              {form.mobileOtpSent && !form.mobileVerified && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={form.mobileOtp}
                    onChange={(e) => updateField('mobileOtp', e.target.value)}
                    placeholder="Enter 4-6 digit OTP (e.g. 1234)"
                    className="w-52 px-3 py-1.5 rounded-lg border border-[#EFE9DE] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (form.mobileOtp.trim().length >= 4) {
                        updateField('mobileVerified', true);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#A8422B] text-white text-xs font-semibold hover:bg-[#8E341F]"
                  >
                    Verify OTP
                  </button>
                </div>
              )}
            </div>

            {/* Email + OTP */}
            <div className="space-y-2">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F]">
                Email + OTP *
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    updateField('email', e.target.value);
                    updateField('emailVerified', false);
                  }}
                  placeholder="artisan@studio.com"
                  className="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
                {form.emailVerified ? (
                  <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => updateField('emailOtpSent', true)}
                    className="px-3.5 py-2 rounded-xl bg-[#142234] hover:bg-[#1B2F49] text-white text-xs font-semibold transition-colors"
                  >
                    {form.emailOtpSent ? 'Resend OTP' : 'Send OTP'}
                  </button>
                )}
              </div>

              {form.emailOtpSent && !form.emailVerified && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    maxLength={6}
                    value={form.emailOtp}
                    onChange={(e) => updateField('emailOtp', e.target.value)}
                    placeholder="Enter 4-6 digit OTP (e.g. 1234)"
                    className="w-52 px-3 py-1.5 rounded-lg border border-[#EFE9DE] bg-white text-xs focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (form.emailOtp.trim().length >= 4) {
                        updateField('emailVerified', true);
                      }
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#A8422B] text-white text-xs font-semibold hover:bg-[#8E341F]"
                  >
                    Verify OTP
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* 2. BUSINESS INFORMATION */}
          <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-4">
            <div className="flex items-center gap-2 border-b border-[#FAF5EC] pb-2.5">
              <Building2 className="w-4 h-4 text-[#A8422B]" />
              <h4 className="font-serif font-semibold text-base text-[#1F2429]">
                2. Business Information
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Business / Studio Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Seller Type *
                </label>
                <select
                  value={form.sellerType}
                  onChange={(e) => updateField('sellerType', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                >
                  {SELLER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                Business Address *
              </label>
              <textarea
                rows={2}
                required
                value={form.businessAddress}
                onChange={(e) => updateField('businessAddress', e.target.value)}
                placeholder="Workshop / studio street address, city, state, PIN code"
                className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  PAN Details *
                </label>
                <input
                  type="text"
                  required
                  maxLength={10}
                  value={form.panNumber}
                  onChange={(e) => updateField('panNumber', e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  GSTIN (If Applicable)
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={form.gstin}
                  onChange={(e) => updateField('gstin', e.target.value.toUpperCase())}
                  placeholder="Optional — 15-digit GSTIN"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>
            </div>
          </section>

          {/* 3. BANK ACCOUNT VERIFICATION */}
          <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-4">
            <div className="flex items-center gap-2 border-b border-[#FAF5EC] pb-2.5">
              <Landmark className="w-4 h-4 text-[#A8422B]" />
              <h4 className="font-serif font-semibold text-base text-[#1F2429]">
                3. Bank Account Verification
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Account Holder Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.accountHolderName}
                  onChange={(e) => {
                    updateField('accountHolderName', e.target.value);
                    updateField('bankVerified', false);
                  }}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Account Number *
                </label>
                <input
                  type="text"
                  required
                  value={form.accountNumber}
                  onChange={(e) => {
                    updateField('accountNumber', e.target.value.replace(/\D/g, ''));
                    updateField('bankVerified', false);
                  }}
                  placeholder="Enter bank account number"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3">
              <div className="flex-1 min-w-[180px]">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  IFSC Code *
                </label>
                <input
                  type="text"
                  required
                  maxLength={11}
                  value={form.ifscCode}
                  onChange={(e) => {
                    updateField('ifscCode', e.target.value.toUpperCase());
                    updateField('bankVerified', false);
                  }}
                  placeholder="e.g. SBIN0001234"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>

              {form.bankVerified ? (
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  Bank Account Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (
                      form.accountHolderName.trim() &&
                      form.accountNumber.trim().length >= 6 &&
                      form.ifscCode.trim().length >= 8
                    ) {
                      updateField('bankVerified', true);
                    }
                  }}
                  className="px-4 py-2 rounded-xl bg-[#142234] hover:bg-[#1B2F49] text-white text-xs font-semibold transition-colors"
                >
                  Verify Bank Account
                </button>
              )}
            </div>
          </section>

          {/* 4. PRODUCT & COMPLIANCE DETAILS */}
          <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EFE9DE] space-y-4">
            <div className="flex items-center gap-2 border-b border-[#FAF5EC] pb-2.5">
              <PackageCheck className="w-4 h-4 text-[#A8422B]" />
              <h4 className="font-serif font-semibold text-base text-[#1F2429]">
                4. Product &amp; Compliance Details
              </h4>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-2">
                Product Categories
              </label>
              <div className="flex flex-wrap gap-2">
                {PRODUCT_CATEGORY_OPTIONS.map((cat) => {
                  const selected = form.productCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selected
                          ? 'bg-[#A8422B] text-white'
                          : 'bg-[#FAF7F2] border border-[#EFE9DE] text-[#5D5952] hover:border-[#A8422B]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Artisan / Manufacturer / Reseller *
                </label>
                <select
                  value={form.makerRole}
                  onChange={(e) => updateField('makerRole', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                >
                  <option value="Artisan">Artisan (Handmade Creator)</option>
                  <option value="Manufacturer">Manufacturer (Workshop / Unit)</option>
                  <option value="Reseller">Reseller (Curated Craft Seller)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
                  Applicable Licences (Optional)
                </label>
                <input
                  type="text"
                  value={form.applicableLicences}
                  onChange={(e) => updateField('applicableLicences', e.target.value)}
                  placeholder="e.g. Udyam / MSME, Artisan ID, Handloom Mark"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#EFE9DE] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
                />
              </div>
            </div>

            {/* Seller Declaration & Agreement */}
            <label className="flex items-start gap-2.5 pt-2 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={form.declarationAccepted}
                onChange={(e) => updateField('declarationAccepted', e.target.checked)}
                className="mt-0.5 accent-[#A8422B]"
              />
              <span className="text-xs text-[#5D5952] leading-relaxed">
                I declare that all personal, business, bank, and craft details provided above are true and authentic, and I agree to AIVA Studio&apos;s Seller Terms &amp; Compliance Policy.
              </span>
            </label>
          </section>

          {/* Footer Submit */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#7B776F] hover:bg-stone-200/50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !form.declarationAccepted}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] disabled:opacity-50 text-white shadow-sm transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

