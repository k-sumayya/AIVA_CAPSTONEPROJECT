import React, { useState, useEffect } from 'react';
import { X, UserCheck, Camera, ShieldCheck } from 'lucide-react';
import { uploadImagesToCloud } from '../utils/uploadImage';

/**
 * EditProfileModal Component
 * Lets the artisan update their profile photo, display name, studio name, and craft specialty,
 * or open Seller Verification.
 */
export default function EditProfileModal({
  isOpen,
  onClose,
  artisanName,
  studioName,
  craftSpecialty,
  profilePhoto,
  verificationStatus,
  onOpenVerification,
  onSaveProfile,
}) {
  const [name, setName] = useState(artisanName);
  const [studio, setStudio] = useState(studioName);
  const [specialty, setSpecialty] = useState(craftSpecialty);
  const [photoPreview, setPhotoPreview] = useState(profilePhoto);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setName(artisanName);
      setStudio(studioName);
      setSpecialty(craftSpecialty);
      setPhotoPreview(profilePhoto);
    }
  }, [isOpen, artisanName, studioName, craftSpecialty, profilePhoto]);

  if (!isOpen) return null;

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingPhoto(true);
    try {
      const urls = await uploadImagesToCloud([file]);
      if (urls[0]) setPhotoPreview(urls[0]);
    } catch (err) {
      console.error('Profile photo upload error:', err);
    } finally {
      setIsUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !studio.trim()) return;
    onSaveProfile({
      artisanName: name.trim(),
      studioName: studio.trim(),
      craftSpecialty: specialty.trim(),
      profilePhoto: photoPreview,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-[#FAF7F2] rounded-3xl w-full max-w-md p-6 sm:p-7 border border-[#EFE9DE] shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE9DE] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#FAF0EC] text-[#A8422B] flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1F2429]">
                Edit Profile
              </h3>
              <p className="text-xs text-[#7B776F]">
                Update your artisan and studio details
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-stone-200/60 flex items-center justify-center text-[#7B776F] hover:text-[#1F2429]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Profile Photo Upload */}
          <div className="flex items-center gap-4 pb-2">
            <img
              src={photoPreview}
              alt={name}
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm ring-1 ring-[#EFE9DE]"
            />
            <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#EFE9DE] hover:border-[#A8422B] text-xs font-semibold text-[#1F2429] transition-colors">
              <Camera className="w-3.5 h-3.5 text-[#A8422B]" />
              <span>{isUploadingPhoto ? 'Uploading...' : 'Update Profile Photo'}</span>
              <input
                type="file"
                accept="image/*"
                disabled={isUploadingPhoto}
                onChange={handlePhotoChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Artisan Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Studio Name
            </label>
            <input
              type="text"
              required
              value={studio}
              onChange={(e) => setStudio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#7B776F] mb-1">
              Craft Specialty
            </label>
            <input
              type="text"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="e.g. Pottery & Handloom Weaving"
              className="w-full px-4 py-2.5 rounded-xl border border-[#EFE9DE] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#A8422B]/30"
            />
          </div>

          {/* Seller Verification Shortcut inside Edit Profile */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-[#EFE9DE]">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#A8422B]" />
              <div>
                <p className="text-xs font-semibold text-[#1F2429]">Seller Verification</p>
                <p className="text-[11px] text-[#7B776F]">
                  {verificationStatus ? `Status: ${verificationStatus}` : 'Get the Verified Maker badge'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenVerification && onOpenVerification();
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#142234] hover:bg-[#1B2F49] text-white transition-colors"
            >
              {verificationStatus ? 'View Status' : 'Apply for Verification'}
            </button>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EFE9DE]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-semibold text-[#7B776F] hover:bg-stone-200/50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full text-xs font-semibold bg-[#A8422B] hover:bg-[#8E341F] text-white shadow-sm transition-colors"
            >
              Save Profile
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}

