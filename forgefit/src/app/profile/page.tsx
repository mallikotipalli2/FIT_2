'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useUserStore } from '@/store/useUserStore';
import { useWorkoutStore } from '@/store/useWorkoutStore';
import { useHydration } from '@/hooks/useHydration';
import { calculateStreak } from '@/lib/calculations';
import { Header } from '@/components/layout/Header';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { APP_NAME } from '@/lib/constants';

// ─── Constants ───────────────────────────────────────────────────────────────

const MAX_IMAGE_SIZE = 512;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// ─── Image utils ─────────────────────────────────────────────────────────────

function compressImage(file: File, maxSize: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;

        if (width > height && width > maxSize) {
          height = (height * maxSize) / width;
          width = maxSize;
        } else if (height > maxSize) {
          width = (width * maxSize) / height;
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas not supported'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = reader.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

interface AvatarProps {
  name: string;
  src?: string;
  editable?: boolean;
  onUpload?: (dataUrl: string) => void;
  onRemove?: () => void;
}

function Avatar({ name, src, editable = false, onUpload, onRemove }: AvatarProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleFile = useCallback(
    async (file: File) => {
      if (!ACCEPTED_TYPES.includes(file.type)) return;
      try {
        const dataUrl = await compressImage(file, MAX_IMAGE_SIZE);
        onUpload?.(dataUrl);
      } catch {
        // no-op
      }
    },
    [onUpload],
  );

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={editable ? () => fileRef.current?.click() : undefined}
        className={`relative w-24 h-24 rounded-full overflow-hidden flex items-center justify-center
          ${src ? 'border-2 border-accent/35 bg-bg-elevated' : 'bg-gradient-to-br from-accent/20 to-accent/5 border-2 border-accent/35 text-accent font-bold text-3xl'}
          ${editable ? 'cursor-pointer group' : ''}`}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span>{initials || '?'}</span>
        )}

        {editable && (
          <div className="absolute inset-0 bg-black/45 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
        )}
      </button>

      {editable && (
        <>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="user"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.target.value = '';
            }}
          />
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => fileRef.current?.click()} className="text-xs text-accent font-medium hover:text-accent-hover transition-colors">
              {src ? 'Change photo' : 'Add photo'}
            </button>
            {src && onRemove && (
              <>
                <span className="text-fg-muted">·</span>
                <button type="button" onClick={onRemove} className="text-xs text-fg-secondary hover:text-red-500 transition-colors">
                  Remove
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Read-only info row ──────────────────────────────────────────────────────

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-border last:border-b-0">
      <span className="text-sm text-fg-secondary">{label}</span>
      <span className="text-sm font-medium text-fg-primary">{value}</span>
    </div>
  );
}

// ─── Settings row ─────────────────────────────────────────────────────────────

function SettingRow({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-3.5 border-b border-border last:border-b-0">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-8 h-8 rounded-lg bg-bg-elevated border border-border flex items-center justify-center text-fg-secondary">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-fg-primary">{title}</p>
          {subtitle && <p className="text-xs text-fg-secondary">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

// ─── Stat pill ───────────────────────────────────────────────────────────────

function StatPill({ value, label, icon }: { value: string; label: string; icon: string }) {
  return (
    <div className="flex flex-col items-center gap-1 bg-bg-surface border border-border rounded-2xl p-4 flex-1 shadow-card">
      <span className="text-sm">{icon}</span>
      <span className="text-xl font-bold text-fg-primary">{value}</span>
      <span className="text-[10px] uppercase tracking-wider text-fg-secondary font-medium">{label}</span>
    </div>
  );
}

// ─── Validation ──────────────────────────────────────────────────────────────

function validatePhone(phone: string): string | null {
  if (!phone) return null; // optional field
  const digits = phone.replace(/[\s\-().+]/g, '');
  if (!/^\d+$/.test(digits)) return 'Phone must contain only digits';
  if (digits.length < 7) return 'Phone number is too short (min 7 digits)';
  if (digits.length > 15) return 'Phone number is too long (max 15 digits)';
  return null;
}

// ─── Main page ───────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const hydrated = useHydration();
  const profile = useUserStore((s) => s.profile);
  const setProfile = useUserStore((s) => s.setProfile);
  const clearProfile = useUserStore((s) => s.clearProfile);
  const updateSettings = useUserStore((s) => s.updateSettings);
  const workouts = useWorkoutStore((s) => s.workouts);

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editAvatar, setEditAvatar] = useState<string | undefined>(undefined);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [showClear, setShowClear] = useState(false);
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  useEffect(() => {
    if (isEditing && profile) {
      setEditName(profile.name);
      setEditPhone(profile.phone || '');
      setEditAvatar(profile.avatar);
      setPhoneError(null);
    }
  }, [isEditing, profile]);

  const isDirty = useMemo(() => {
    if (!profile) return false;
    return (
      editName.trim() !== profile.name ||
      (editPhone.trim() || '') !== (profile.phone || '') ||
      editAvatar !== profile.avatar
    );
  }, [profile, editName, editPhone, editAvatar]);

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const uniqueDays = workouts.reduce((acc, w) => {
    acc.add(w.date);
    return acc;
  }, new Set<string>()).size;
  const streak = calculateStreak(workouts);

  const handleSave = () => {
    if (!editName.trim()) return;
    const pErr = validatePhone(editPhone.trim());
    if (pErr) {
      setPhoneError(pErr);
      return;
    }
    setProfile({
      name: editName.trim(),
      phone: editPhone.trim() || undefined,
      avatar: editAvatar,
    });
    setIsEditing(false);
  };

  const handleCancelAttempt = () => {
    if (isDirty) {
      setShowDiscardConfirm(true);
      return;
    }
    setIsEditing(false);
  };

  const handleDiscardChanges = () => {
    setShowDiscardConfirm(false);
    setIsEditing(false);
  };

  const handleClear = () => {
    clearProfile();
    setIsEditing(false);
    setShowClear(false);
  };

  // ─── No profile yet → show setup form ─────────────────────────────────
  if (!profile) {
    return (
      <>
        <Header title="Profile" />
        <div className="px-4 py-8 space-y-8">
          {/* Welcome */}
          <div className="flex flex-col items-center text-center space-y-3">
            <Avatar
              name={editName || '?'}
              src={editAvatar}
              editable
              onUpload={(url) => setEditAvatar(url)}
              onRemove={() => setEditAvatar(undefined)}
            />
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-fg-primary">Welcome to {APP_NAME}</h2>
              <p className="text-sm text-fg-secondary max-w-[260px] mx-auto">
                Set up profile to track workouts & toggle theme
              </p>
            </div>
          </div>

          {/* Setup form */}
          <div className="space-y-4">
            <Input
              label="Name"
              placeholder="Your name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              autoFocus
            />
            <Input
              label="Phone (optional)"
              placeholder="+91 XXXXX XXXXX"
              type="tel"
              maxLength={20}
              value={editPhone}
              onChange={(e) => {
                setEditPhone(e.target.value);
                if (phoneError) setPhoneError(validatePhone(e.target.value.trim()));
              }}
              onBlur={() => setPhoneError(validatePhone(editPhone.trim()))}
              error={phoneError ?? undefined}
            />
          </div>

          <Button
            fullWidth
            size="lg"
            onClick={() => {
              if (!editName.trim()) return;
              const pErr = validatePhone(editPhone.trim());
              if (pErr) {
                setPhoneError(pErr);
                return;
              }
              setProfile({
                name: editName.trim(),
                phone: editPhone.trim() || undefined,
                avatar: editAvatar,
              });
            }}
            disabled={!editName.trim()}
          >
            Get Started
          </Button>
        </div>
      </>
    );
  }

  // ─── Edit mode ─────────────────────────────────────────────────────────
  if (isEditing) {
    return (
      <>
        <Header
          title="Edit Profile"
          leftAction={
            <button
              onClick={handleCancelAttempt}
              className="w-8 h-8 flex items-center justify-center text-fg-secondary hover:text-fg-primary transition-colors"
              aria-label="Close edit"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          }
          rightAction={
            <Button size="sm" onClick={handleSave} disabled={!editName.trim()}>
              Save
            </Button>
          }
        />

        <div className="px-4 py-6 space-y-6 animate-fade-in">
          {/* Avatar with upload */}
          <div className="flex justify-center">
            <Avatar
              name={editName || '?'}
              src={editAvatar}
              editable
              onUpload={(url) => setEditAvatar(url)}
              onRemove={() => setEditAvatar(undefined)}
            />
          </div>

          {/* Form fields */}
          <div className="space-y-4">
            <Input
              label="Name"
              placeholder="Your name"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              autoFocus
            />
            <Input
              label="Phone (optional)"
              placeholder="+91 XXXXX XXXXX"
              type="tel"
              maxLength={20}
              value={editPhone}
              onChange={(e) => {
                setEditPhone(e.target.value);
                if (phoneError) setPhoneError(validatePhone(e.target.value.trim()));
              }}
              onBlur={() => setPhoneError(validatePhone(editPhone.trim()))}
              error={phoneError ?? undefined}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" fullWidth onClick={handleCancelAttempt}>
              Cancel
            </Button>
            <Button fullWidth onClick={handleSave} disabled={!editName.trim()}>
              Save Changes
            </Button>
          </div>
        </div>
      </>
    );
  }

  const theme = profile.settings.theme;

  // ─── View mode (default) ───────────────────────────────────────────────
  return (
    <>
      <Header title="Profile" />

      <div className="px-4 py-6 space-y-6">
        {/* ── Identity section ────────────────────────────────────────── */}
        <div className="flex flex-col items-center text-center space-y-3 pt-2">
          <Avatar name={profile.name} src={profile.avatar} />
          <div>
            <h2 className="text-xl font-bold text-fg-primary">{profile.name}</h2>
            {profile.phone && (
              <p className="text-sm text-fg-secondary mt-0.5">{profile.phone}</p>
            )}
          </div>
        </div>

        {/* ── Stats row ───────────────────────────────────────────────── */}


        <div className="flex gap-3">
          <StatPill value={String(workouts.length)} label="Workouts" icon="💪" />
          <StatPill value={String(uniqueDays)} label="Active Days" icon="📅" />
          <StatPill value={String(streak)} label="Streak" icon="🔥" />
        </div>

        {/* ── Profile info (read-only rows) ───────────────────────────── */}
        <Card>
          <InfoRow label="Name" value={profile.name} />
          <InfoRow label="Phone" value={profile.phone || 'Not set'} />
          <InfoRow label="Weight Unit" value="kg" />
          <InfoRow
            label="Member since"
            value={new Date(profile.createdAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          />
        </Card>

        {/* ── Edit profile CTA ────────────────────────────────────────── */}
        <Button fullWidth size="lg" onClick={() => setIsEditing(true)}>
          Edit Profile
        </Button>

        {/* ── Settings section ─────────────────────────────────────────── */}
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-fg-secondary uppercase tracking-wider">
            Account Settings
          </h3>
          <Card>
            <SettingRow
              icon={<SunMoonIcon />}
              title="Theme"
              subtitle={theme === 'dark' ? 'Dark mode' : 'Light mode'}
              action={
                <button
                  onClick={() => updateSettings({ theme: theme === 'dark' ? 'light' : 'dark' })}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-bg-elevated border border-border text-fg-primary"
                >
                  Switch
                </button>
              }
            />
            <SettingRow
              icon={<BellIcon />}
              title="Notifications"
              subtitle="Coming soon"
              action={<ChevronRight />}
            />
          </Card>
        </section>

        {/* ── Danger zone ─────────────────────────────────────────────── */}
        <section className="space-y-2 pb-4">
          <h3 className="text-xs font-medium text-red-500/80 uppercase tracking-wider">
            Danger Zone
          </h3>
          <Card>
            <SettingRow
              icon={<ShieldIcon />}
              title="Clear All Data"
              subtitle="Delete local profile and workout history"
              action={
                <Button variant="danger" size="sm" onClick={() => setShowClear(true)}>
                  Clear
                </Button>
              }
            />
          </Card>
        </section>
      </div>

      {/* ── Clear confirmation modal ──────────────────────────────────── */}
      {showClear && (
        <ConfirmDialog
          title="Clear all data?"
          message="This will delete your profile and all workout history. This cannot be undone."
          confirmLabel="Clear"
          onCancel={() => setShowClear(false)}
          onConfirm={handleClear}
          danger
        />
      )}

      {/* ── Discard changes confirmation modal ─────────────────────────── */}
      {showDiscardConfirm && (
        <ConfirmDialog
          title="Discard changes?"
          message="You have unsaved changes in your profile."
          confirmLabel="Discard"
          onCancel={() => setShowDiscardConfirm(false)}
          onConfirm={handleDiscardChanges}
          danger
        />
      )}
    </>
  );
}

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onCancel,
  onConfirm,
  danger = false,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  danger?: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xs mx-4 bg-bg-surface border border-border rounded-2xl p-5 space-y-4 animate-scale-in shadow-card">
        <h3 className="text-base font-semibold text-fg-primary">{title}</h3>
        <p className="text-sm text-fg-secondary">{message}</p>
        <div className="flex gap-3">
          <Button variant="secondary" fullWidth onClick={onCancel}>
            Cancel
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} fullWidth onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function SunMoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
