import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  BedDouble,
  Bell,
  BookOpen,
  CalendarCheck,
  Compass,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Globe,
  HelpCircle,
  Image,
  Inbox,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  MapPin,
  Menu,
  MessageSquareQuote,
  Shield,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/AuthContext';
import { ROLE_LABELS, type PermissionCode } from '@/lib/permissions';
import { cn } from '@/lib/utils';

interface NavGroup {
  label: string;
  items: {
    to: string;
    label: string;
    icon: typeof LayoutDashboard;
    permission?: PermissionCode;
    end?: boolean;
  }[];
}

/**
 * Client-friendly sidebar — zero technical jargon (no SEO/Audit Logs clutter).
 * Focused on Bookings, Visitors/Inquiries, Quotes, Tours, Pages, and Photos.
 */
const ADMIN_NAV_GROUPS: NavGroup[] = [
  {
    label: 'Customers & Bookings',
    items: [
      { to: '/matata', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/matata/reports', label: 'Daily Reports', icon: BarChart3 },
      { to: '/matata/inquiries', label: 'Quote Requests & Leads', icon: Inbox, permission: 'bookings.manage' },
      { to: '/matata/bookings', label: 'Bookings', icon: CalendarCheck, permission: 'bookings.manage' },
      { to: '/matata/customers', label: 'Customers', icon: Users, permission: 'customers.manage' },
      { to: '/matata/quotations', label: 'Proposals & Quotes', icon: FileSpreadsheet, permission: 'quotations.manage' },
      { to: '/matata/payments', label: 'Payments', icon: CreditCard, permission: 'payments.manage' },
    ],
  },
  {
    label: 'Tours & Places',
    items: [
      { to: '/matata/tours', label: 'Tours & Packages', icon: Compass, permission: 'tours.manage' },
      { to: '/matata/itineraries', label: 'Day-by-Day Itineraries', icon: ListOrdered, permission: 'tours.manage' },
      { to: '/matata/destinations', label: 'Destinations', icon: MapPin, permission: 'destinations.manage' },
      { to: '/matata/activities', label: 'Activities', icon: Activity, permission: 'destinations.manage' },
      { to: '/matata/accommodations', label: 'Lodges & Hotels', icon: BedDouble, permission: 'destinations.manage' },
    ],
  },
  {
    label: 'Website & Photos',
    items: [
      { to: '/matata/pages', label: 'All Website Pages', icon: FileText, permission: 'content.manage' },
      { to: '/matata/media', label: 'Photos & Gallery', icon: Image, permission: 'content.manage' },
      { to: '/matata/settings', label: 'Contact & Office Info', icon: MapPin, permission: 'settings.manage' },
      { to: '/matata/blog', label: 'Travel Stories', icon: BookOpen, permission: 'content.manage' },
      { to: '/matata/testimonials', label: 'Guest Reviews', icon: MessageSquareQuote, permission: 'content.manage' },
      { to: '/matata/faqs', label: 'Questions (FAQ)', icon: HelpCircle, permission: 'content.manage' },
      { to: '/matata/translations', label: 'Languages (EN/FR/DE)', icon: Globe, permission: 'content.manage' },
    ],
  },
  {
    label: 'Team',
    items: [
      { to: '/matata/staff', label: 'Staff Accounts', icon: Shield, permission: 'staff.manage' },
      { to: '/matata/notifications', label: 'Alerts', icon: Bell },
    ],
  },
];

export function AdminLayout() {
  const { session, profile, loading, isConfigured, signOut, can } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory text-charcoal-500 text-sm">
        Signing you in...
      </div>
    );
  }

  if (!isConfigured || !session || !profile?.is_active) {
    return <Navigate to="/matata/login" replace />;
  }

  return (
    <div className="min-h-screen flex bg-ivory-100 text-charcoal">
      <Helmet>
        <title>Management Portal | Bunda Missionary Tours</title>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Helmet>
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 bg-forest-950 text-ivory-200 flex flex-col border-r border-gold-400/15 transition-transform duration-200 lg:static lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-20 items-center justify-between px-5 border-b border-ivory/10">
          <Link to="/matata">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-ivory-300 hover:text-ivory"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {ADMIN_NAV_GROUPS.map((group) => {
            const visibleItems = group.items.filter(
              (item) => !isConfigured || !item.permission || can(item.permission)
            );
            if (visibleItems.length === 0) return null;
            return (
              <div key={group.label} className="space-y-1">
                <p className="px-3 text-[10px] font-semibold uppercase tracking-editorial text-gold-300/80">
                  {group.label}
                </p>
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-2.5 px-3 py-2.5 text-xs font-medium transition-colors',
                          isActive
                            ? 'bg-olive-700 text-ivory border-l-2 border-gold-400'
                            : 'text-ivory-300/80 hover:bg-forest-900 hover:text-ivory'
                        )
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-ivory/10 space-y-3">
          <div className="text-xs">
            <p className="font-medium text-ivory truncate">
              {profile?.full_name || 'Bunda Staff'}
            </p>
            <p className="text-ivory-300/70">
              {profile?.role_code ? ROLE_LABELS[profile.role_code] : 'Staff'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="outlineLight" size="sm" className="flex-1 text-[10px]">
              <Link to="/en">View Live Website</Link>
            </Button>
            {isConfigured && (
              <Button
                variant="ghost"
                size="icon"
                onClick={signOut}
                title="Sign Out"
                className="text-ivory-300 hover:text-ivory hover:bg-forest-800"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-ivory-300 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-forest-900"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-semibold uppercase tracking-editorial text-charcoal-500">
              Bunda Missionary Tours · Management Panel
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/en"
              className="text-xs font-medium text-olive-700 hover:underline"
            >
              Open Website →
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
