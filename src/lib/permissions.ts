export type RoleCode =
  | 'super_admin'
  | 'administrator'
  | 'tour_manager'
  | 'booking_officer'
  | 'content_editor';

export type PermissionCode =
  | 'tours.manage'
  | 'destinations.manage'
  | 'bookings.manage'
  | 'customers.manage'
  | 'quotations.manage'
  | 'payments.manage'
  | 'content.manage'
  | 'settings.manage'
  | 'staff.manage'
  | 'audit.view';

export const ROLE_LABELS: Record<RoleCode, string> = {
  super_admin: 'Super Admin',
  administrator: 'Administrator',
  tour_manager: 'Tour Manager',
  booking_officer: 'Booking Officer',
  content_editor: 'Content Editor',
};

export const ROLE_PERMISSIONS: Record<RoleCode, PermissionCode[]> = {
  super_admin: [
    'tours.manage',
    'destinations.manage',
    'bookings.manage',
    'customers.manage',
    'quotations.manage',
    'payments.manage',
    'content.manage',
    'settings.manage',
    'staff.manage',
    'audit.view',
  ],
  administrator: [
    'tours.manage',
    'destinations.manage',
    'bookings.manage',
    'customers.manage',
    'quotations.manage',
    'payments.manage',
    'content.manage',
    'settings.manage',
    'staff.manage',
    'audit.view',
  ],
  tour_manager: ['tours.manage', 'destinations.manage', 'quotations.manage', 'content.manage'],
  booking_officer: ['bookings.manage', 'customers.manage', 'quotations.manage', 'payments.manage'],
  content_editor: ['content.manage'],
};

export function hasRolePermission(
  role: RoleCode | null | undefined,
  permission: PermissionCode
): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}
