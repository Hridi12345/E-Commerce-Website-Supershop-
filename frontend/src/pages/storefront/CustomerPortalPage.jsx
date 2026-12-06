import React, { useState, useEffect, useCallback } from 'react';
import {
  ShoppingBag, MapPin, Heart, ShieldCheck, MessageSquare,
  RotateCcw, Download, Trash2, Plus, CheckCircle2,
  LayoutDashboard, User, Key, Star, Tag, Building2, Truck, AlertTriangle,
  Edit3, Copy, Check, XCircle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { api } from '../../api';
import { BANGLADESH_CITIES } from '../../utils/locations';

const STATUS_BADGE_MAP = {
  open: 'bg-blue-50 text-[#283487] border border-blue-200',
  in_progress: 'bg-amber-50 text-amber-800 border border-amber-200',
  resolved: 'bg-[#F0F4EB] text-[#566E4E] border border-[#C1C8B3]',
  closed: 'bg-slate-100 text-[#5F6967] border border-slate-200',
};

const ORDER_BADGE_MAP = {
  delivered: 'bg-[#F0F4EB] text-[#566E4E] border border-[#C1C8B3]',
  cancelled: 'bg-rose-50 text-rose-700 border border-rose-200',
  returned: 'bg-rose-50 text-rose-700 border border-rose-200',
};

export default function CustomerPortalPage({ initialTab = 'overview', onNavigate }) {
  const { user, logout } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist } = useWishlist();

  const [activeTab, setActiveTab] = useState(initialTab || 'overview');
  const [loadingPortal, setLoadingPortal] = useState(false);

  const [profileData, setProfileData] = useState(null);
  const [orders, setOrders] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [couponFilter, setCouponFilter] = useState('all');
  const [copiedCoupon, setCopiedCoupon] = useState('');

  // Support Tickets
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketReply, setTicketReply] = useState('');
  const [ticketReplyError, setTicketReplyError] = useState('');
  const [newTicketSubject, setNewTicketSubject] = useState('');
  const [newTicketCategory, setNewTicketCategory] = useState('Order Inquiry');
  const [newTicketMessage, setNewTicketMessage] = useState('');
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);

  // Profile & Password Edit State
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');
  const [profileErrorMsg, setProfileErrorMsg] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState({ text: '', isError: false });

  // Address Modal State
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addrFullName, setAddrFullName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [addrBuilding, setAddrBuilding] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState(BANGLADESH_CITIES[0]);
  const [addrIsDefault, setAddrIsDefault] = useState(false);

  // Orders & Modals
  const [inspectOrder, setInspectOrder] = useState(null);
  const [trackingModalOrder, setTrackingModalOrder] = useState(null);
  const [cancelTargetOrder, setCancelTargetOrder] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(false);
  const [orderNotice, setOrderNotice] = useState({ text: '', isError: false });

  // RMA Modal
  const [rmaOrderNumber, setRmaOrderNumber] = useState(null);
  const [rmaReason, setRmaReason] = useState('');
  const [rmaSuccess, setRmaSuccess] = useState(false);

  // Reviews Edit State
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [reviewEditRating, setReviewEditRating] = useState(5);
  const [reviewEditTitle, setReviewEditTitle] = useState('');
  const [reviewEditComment, setReviewEditComment] = useState('');
  const [reviewSaving, setReviewSaving] = useState(false);

  // Privacy & Data Rights State
  const [exportingData, setExportingData] = useState(false);
  const [exportStatus, setExportStatus] = useState({ text: '', isError: false });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteAcknowledged, setDeleteAcknowledged] = useState(false);
  const [deleteConfirmWord, setDeleteConfirmWord] = useState('');
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  const [deleteCompletedMsg, setDeleteCompletedMsg] = useState('');

  // Keep active tab synced when navigating directly via header dropdown or routes
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const selectTab = (tabId) => {
    setActiveTab(tabId);
    if (onNavigate) {
      onNavigate('portal', { tab: tabId });
    }
  };

  const loadPortalData = useCallback(async () => {
    if (!user) return;
    setLoadingPortal(true);
    try {
      const [pRes, oRes, aRes, wRes, rRes, cRes, tRes] = await Promise.allSettled([
        api.getMyProfile(),
        api.getMyOrders(),
        api.getSavedAddresses(),
        api.getWishlist(),
        api.getMyReviews(),
        api.getAvailableCoupons(),
        api.getSupportTickets(),
      ]);

      if (pRes.status === 'fulfilled' && pRes.value) {
        setProfileData(pRes.value);
        setEditName(pRes.value.name || '');
        setEditPhone(pRes.value.phone || '');
      }
      if (oRes.status === 'fulfilled') setOrders(oRes.value || []);
      if (aRes.status === 'fulfilled') setAddresses(aRes.value || []);
      if (wRes.status === 'fulfilled') setWishlist(wRes.value || []);
      if (rRes.status === 'fulfilled') setReviews(rRes.value || []);
      if (cRes.status === 'fulfilled') setCoupons(cRes.value || []);
      if (tRes.status === 'fulfilled') setTickets(tRes.value || []);
    } finally {
      setLoadingPortal(false);
    }
  }, [user]);

  useEffect(() => {
    api.getAvailableCoupons().then((c) => setCoupons(c || [])).catch(() => {});
    if (user) {
      loadPortalData();
    }
  }, [user, activeTab, loadPortalData]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileSuccessMsg('');
    setProfileErrorMsg('');
    setProfileSaving(true);
    try {
      await api.updateMyProfile({ name: editName, phone: editPhone });
      setProfileSuccessMsg('Profile information updated successfully.');
      setTimeout(() => setProfileSuccessMsg(''), 3500);
      loadPortalData();
    } catch (err) {
      setProfileErrorMsg(err.message || 'Failed to update profile');
    } finally {
      setProfileSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordMsg({ text: '', isError: false });
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ text: 'New passwords do not match.', isError: true });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg({ text: 'Password must be at least 6 characters long.', isError: true });
      return;
    }
    setPasswordSaving(true);
    try {
      await api.changeMyPassword(currentPassword, newPassword);
      setPasswordMsg({ text: 'Password updated successfully.', isError: false });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => setPasswordMsg({ text: '', isError: false }), 3500);
    } catch (err) {
      setPasswordMsg({ text: err.message || 'Password update failed', isError: true });
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleOpenAddressModal = (addr = null) => {
    if (addr) {
      setEditingAddressId(addr.id);
      setAddrFullName(addr.full_name || '');
      setAddrPhone(addr.phone || '');
      setAddrBuilding(addr.building || '');
      setAddrStreet(addr.street || '');
      setAddrCity(addr.city || BANGLADESH_CITIES[0]);
      setAddrIsDefault(Boolean(addr.is_default));
    } else {
      setEditingAddressId(null);
      setAddrFullName(profileData?.name || user?.name || '');
      setAddrPhone(profileData?.phone || user?.phone || '');
      setAddrBuilding('');
      setAddrStreet('');
      setAddrCity(BANGLADESH_CITIES[0]);
      setAddrIsDefault(addresses.length === 0);
    }
    setShowAddressModal(true);
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        full_name: addrFullName,
        phone: addrPhone,
        building: addrBuilding,
        street: addrStreet,
        city: addrCity,
        is_default: addrIsDefault,
      };
      if (editingAddressId) {
        await api.updateSavedAddress(editingAddressId, payload);
      } else {
        await api.saveAddress(payload);
      }
      setShowAddressModal(false);
      loadPortalData();
    } catch (err) {
      alert(err.message || 'Failed to save address');
    }
  };

  const handleSetDefaultAddress = async (addr) => {
    try {
      await api.updateSavedAddress(addr.id, { is_default: true });
      loadPortalData();
    } catch (err) {
      alert(err.message || 'Could not update default address');
    }
  };

  const handleDeleteAddress = async (id) => {
    if (window.confirm('Remove this saved delivery address?')) {
      try {
        await api.deleteSavedAddress(id);
        loadPortalData();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelTargetOrder) return;
    setCancellingOrder(true);
    setOrderNotice({ text: '', isError: false });
    try {
      const res = await api.cancelCustomerOrder(cancelTargetOrder.order_number);
      setOrderNotice({ text: res.message || `Order #${cancelTargetOrder.order_number} cancelled.`, isError: false });
      setCancelTargetOrder(null);
      loadPortalData();
    } catch (err) {
      setOrderNotice({ text: err.message || 'Failed to cancel order.', isError: true });
    } finally {
      setCancellingOrder(false);
    }
  };

  const handleRepeatOrder = async (orderNumber) => {
    try {
      const res = await api.repeatOrder(orderNumber);
      if (res.items) {
        res.items.forEach((itm) => {
          addToCart(
            {
              id: itm.product_id,
              name: itm.name,
              sku: itm.sku,
              sale_price: itm.unit_price,
              base_price: itm.unit_price,
            },
            null,
            itm.quantity
          );
        });
        onNavigate('checkout');
      }
    } catch {
      setOrderNotice({ text: 'Could not prepare repeat order.', isError: true });
    }
  };

  const handleRequestRMA = async (e) => {
    e.preventDefault();
    if (!rmaOrderNumber || !rmaReason.trim()) return;
    try {
      await api.requestRMA({ order_number: rmaOrderNumber, reason: rmaReason });
      setRmaSuccess(true);
      setTimeout(() => {
        setRmaOrderNumber(null);
        setRmaReason('');
        setRmaSuccess(false);
      }, 2000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemoveWishlistItem = async (w) => {
    await toggleWishlist({ id: w.product_id, product_id: w.product_id });
    setWishlist((prev) => prev.filter((item) => item.product_id !== w.product_id));
  };

  const handleStartEditReview = (r) => {
    setEditingReviewId(r.id);
    setReviewEditRating(r.rating);
    setReviewEditTitle(r.title || '');
    setReviewEditComment(r.comment || '');
  };

  const handleSaveReviewEdit = async (e) => {
    e.preventDefault();
    if (!editingReviewId) return;
    setReviewSaving(true);
    try {
      await api.updateMyReview(editingReviewId, {
        rating: reviewEditRating,
        title: reviewEditTitle,
        comment: reviewEditComment,
      });
      setEditingReviewId(null);
      loadPortalData();
    } catch (err) {
      alert(err.message || 'Failed to update review');
    } finally {
      setReviewSaving(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (window.confirm('Delete this review permanently?')) {
      try {
        await api.deleteMyReview(reviewId);
        loadPortalData();
      } catch (err) {
        alert(err.message || 'Failed to delete review');
      }
    }
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    if (!newTicketSubject.trim() || !newTicketMessage.trim()) return;
    try {
      await api.createSupportTicket({
        subject: newTicketSubject,
        category: newTicketCategory,
        message: newTicketMessage,
      });
      setShowNewTicketModal(false);
      setNewTicketSubject('');
      setNewTicketMessage('');
      loadPortalData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleReplyTicket = async (e) => {
    e.preventDefault();
    if (!selectedTicket || !ticketReply.trim()) return;
    setTicketReplyError('');
    try {
      const res = await api.replySupportTicket(selectedTicket.ticket_number, { message: ticketReply });
      setSelectedTicket({ ...selectedTicket, messages: res.messages });
      setTicketReply('');
      loadPortalData();
    } catch (err) {
      setTicketReplyError(err.message || 'Failed to send reply.');
    }
  };

  const handleDownloadPersonalData = async () => {
    setExportingData(true);
    setExportStatus({ text: '', isError: false });
    try {
      const data = await api.gdprExport();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sushop_personal_data_${user.email}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setExportStatus({ text: 'Your personal data archive has been generated and downloaded.', isError: false });
    } catch (err) {
      setExportStatus({ text: err.message || 'Failed to download your personal data.', isError: true });
    } finally {
      setExportingData(false);
    }
  };

  const handleConfirmAccountDeletion = async (e) => {
    e.preventDefault();
    if (!deleteAcknowledged || deleteConfirmWord.trim().toUpperCase() !== 'DELETE') return;
    setDeletingAccount(true);
    setDeleteError('');
    try {
      const res = await api.gdprDelete();
      if (!res || !res.deleted) {
        throw new Error('Account deletion was not confirmed by the server.');
      }
      setDeleteCompletedMsg(
        res.message || 'Your account and identifying personal details have been removed.'
      );
      setTimeout(() => {
        logout();
        onNavigate('home');
      }, 1500);
    } catch (err) {
      setDeleteError(err.message || 'Could not process account deletion. Please try again.');
      setDeletingAccount(false);
    }
  };

  if (!user) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center px-4 py-16">
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-xs max-w-md w-full text-center space-y-4">
          <div className="w-12 h-12 bg-[#F0F4EB] text-[#566E4E] rounded-lg flex items-center justify-center mx-auto border border-[#C1C8B3]/60">
            <User className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-[#252B2A]">Sign In Required</h2>
          <p className="text-xs text-[#5F6967] leading-relaxed">
            Please log in to your SuShop account to view your dashboard, track orders, and manage preferences.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('login')}
              className="w-full bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold py-2.5 px-4 rounded-lg text-xs transition-colors cursor-pointer shadow-xs"
            >
              Sign In to Your Account
            </button>
          </div>
          <p className="text-[11px] text-[#858E8B]">
            Don&apos;t have an account?{' '}
            <button onClick={() => onNavigate('register')} className="text-[#283487] font-bold hover:underline cursor-pointer">
              Register here
            </button>
          </p>
        </div>
      </div>
    );
  }

  const displayName = profileData?.name || user.name;
  const displayPhone = profileData?.phone || user.phone || 'No phone set';
  const filteredCoupons = coupons.filter((c) => {
    const status = c.status || 'available';
    return couponFilter === 'all' || status === couponFilter;
  });

  const navTabs = [
    { id: 'overview', label: 'Account Overview', icon: LayoutDashboard },
    { id: 'orders', label: `My Orders (${orders.length})`, icon: ShoppingBag },
    { id: 'profile', label: 'My Profile & Password', icon: User },
    { id: 'addresses', label: `My Addresses (${addresses.length})`, icon: MapPin },
    { id: 'wishlist', label: `My Wishlist (${wishlist.length})`, icon: Heart },
    { id: 'reviews', label: `My Reviews (${reviews.length})`, icon: Star },
    { id: 'coupons', label: `My Coupons (${coupons.length})`, icon: Tag },
    { id: 'tickets', label: `Support Tickets (${tickets.length})`, icon: MessageSquare },
    { id: 'privacy', label: 'Privacy & Data Rights', icon: ShieldCheck },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Clean Minimal Account Profile Banner (No Logout or GDPR buttons) */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#283487] text-white flex items-center justify-center font-black text-2xl shrink-0 shadow-xs">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-2xl font-black text-[#252B2A] tracking-tight truncate">
                {displayName}
              </h1>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F0F4EB] text-[#566E4E] border border-[#C1C8B3]">
                {profileData?.segment_tag || 'Customer'}
              </span>
            </div>
            <p className="text-xs text-[#5F6967] truncate">
              {user.email} <span className="text-[#858E8B] mx-1">•</span> {displayPhone}
            </p>
            <p className="text-[11px] font-medium text-[#858E8B]">
              Member since {profileData?.member_since ? profileData.member_since.slice(0, 10) : '2026'}
            </p>
          </div>
        </div>
        {loadingPortal && (
          <span className="text-[11px] text-[#858E8B] font-medium self-start sm:self-center">
            Syncing account...
          </span>
        )}
      </div>

      {/* Responsive Horizontal Navigation Strip for all 9 Sections */}
      <nav
        aria-label="Account sections"
        className="bg-white border border-slate-200 rounded-xl p-1.5 shadow-2xs flex items-center gap-1 overflow-x-auto no-scrollbar"
      >
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => selectTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg flex items-center gap-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#566E4E] text-white shadow-2xs'
                  : 'text-[#5F6967] hover:bg-[#FAF6EE] hover:text-[#283487]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================= 1. ACCOUNT OVERVIEW ================= */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#858E8B]">Total Lifetime Orders</span>
              <p className="text-2xl font-black text-[#252B2A]">{orders.length}</p>
              <span className="text-[11px] text-[#566E4E] font-semibold block">Active account</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#858E8B]">Total Spending</span>
              <p className="text-2xl font-black text-[#283487]">৳{profileData?.ltv || 0}</p>
              <span className="text-[11px] text-[#858E8B] block">Verified purchases</span>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#858E8B]">Saved Wishlist Items</span>
              <p className="text-2xl font-black text-[#252B2A]">{wishlist.length}</p>
              <button
                type="button"
                onClick={() => selectTab('wishlist')}
                className="text-[11px] text-[#283487] hover:underline font-bold cursor-pointer"
              >
                View items →
              </button>
            </div>
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#858E8B]">Saved Addresses</span>
              <p className="text-2xl font-black text-[#252B2A]">{addresses.length}</p>
              <button
                type="button"
                onClick={() => selectTab('addresses')}
                className="text-[11px] text-[#283487] hover:underline font-bold cursor-pointer"
              >
                Manage addresses →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h2 className="text-sm font-black text-[#252B2A]">Recent Order Activity</h2>
                <button
                  type="button"
                  onClick={() => selectTab('orders')}
                  className="text-xs font-bold text-[#283487] hover:underline cursor-pointer"
                >
                  View All Orders →
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-8 text-[#858E8B] text-xs space-y-1.5">
                  <ShoppingBag className="w-8 h-8 mx-auto text-slate-300" />
                  <p>No orders placed yet. Start shopping to view your order activity here.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {orders.slice(0, 3).map((o) => (
                    <div key={o.order_number} className="py-3.5 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-[#252B2A]">#{o.order_number}</span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              ORDER_BADGE_MAP[o.status] || 'bg-slate-100 text-[#283487] border border-slate-200'
                            }`}
                          >
                            {o.status?.replace('_', ' ')}
                          </span>
                        </div>
                        <p className="text-[#858E8B] text-[11px] mt-0.5">
                          {o.date?.slice(0, 10)} • {o.items_count} items
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-black text-[#252B2A] block text-sm">৳{o.total_amount}</span>
                        <button
                          type="button"
                          onClick={() => setInspectOrder(o)}
                          className="text-[11px] text-[#283487] hover:underline font-bold cursor-pointer"
                        >
                          Details &amp; Tracking
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
              <h2 className="text-sm font-black text-[#252B2A] border-b border-slate-100 pb-3">
                Default Shipping Information
              </h2>
              {addresses.find((a) => a.is_default) || addresses[0] ? (
                (() => {
                  const def = addresses.find((a) => a.is_default) || addresses[0];
                  return (
                    <div className="p-4 bg-[#FAF6EE]/60 rounded-lg border border-slate-200 text-xs space-y-1">
                      <span className="font-bold text-[#252B2A] block">{def.full_name}</span>
                      <p className="text-[#5F6967]">
                        {def.building ? `${def.building}, ` : ''}
                        {def.street}
                      </p>
                      <p className="text-[#566E4E] font-bold">{def.city}, Bangladesh</p>
                      <p className="text-[#858E8B] font-mono pt-1">{def.phone}</p>
                    </div>
                  );
                })()
              ) : (
                <div className="p-4 bg-[#FAF6EE]/50 rounded-lg border border-dashed border-slate-300 text-center text-xs text-[#858E8B]">
                  <p>No shipping address saved yet.</p>
                  <button
                    type="button"
                    onClick={() => handleOpenAddressModal()}
                    className="mt-2 text-[#283487] font-bold hover:underline cursor-pointer"
                  >
                    + Add New Address
                  </button>
                </div>
              )}

              <div className="pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => selectTab('profile')}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-[#37413F] font-bold py-2.5 rounded-lg text-xs transition-colors cursor-pointer text-center"
                >
                  Edit Profile &amp; Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2. MY ORDERS (WITH TRACKING & CANCELLATION) ================= */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-black text-[#252B2A]">My Orders ({orders.length})</h2>
              <p className="text-xs text-[#858E8B]">Complete order history, live tracking, returns, and cancellation</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('plp')}
              className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold text-xs px-4 py-2 rounded-lg shadow-2xs cursor-pointer transition-colors"
            >
              Continue Shopping
            </button>
          </div>

          {orderNotice.text && (
            <div
              className={`p-3 rounded-lg border text-xs font-semibold flex items-center justify-between ${
                orderNotice.isError
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-[#F0F4EB] text-[#566E4E] border-[#C1C8B3]'
              }`}
            >
              <span>{orderNotice.text}</span>
              <button
                type="button"
                onClick={() => setOrderNotice({ text: '', isError: false })}
                className="text-xs font-bold ml-3 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}

          {orders.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-2">
              <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-xs text-[#858E8B]">You haven&apos;t placed any orders yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => {
                const canCancel = ['pending', 'payment_confirmed', 'processing_picking'].includes(o.status);
                return (
                  <div key={o.order_number} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 text-xs">
                      <div>
                        <span className="font-bold text-[#858E8B]">Order:</span>{' '}
                        <span className="font-mono font-black text-[#252B2A] text-sm">#{o.order_number}</span>
                        <span className="text-[#858E8B] mx-2">•</span>
                        <span className="text-[#858E8B]">{o.date?.slice(0, 10)}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                            ORDER_BADGE_MAP[o.status] || 'bg-blue-50 text-[#283487] border border-blue-200'
                          }`}
                        >
                          {o.status?.replace('_', ' ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setInspectOrder(o)}
                          className="bg-slate-100 hover:bg-slate-200 text-[#37413F] font-bold px-3 py-1 rounded-lg text-xs cursor-pointer transition-colors"
                        >
                          Order Details
                        </button>
                      </div>
                    </div>

                    <div className="divide-y divide-slate-100 text-xs">
                      {o.items?.map((it, idx) => (
                        <div key={idx} className="py-2 flex items-center justify-between gap-2">
                          <div>
                            <p className="font-bold text-[#37413F]">{it.name}</p>
                            <p className="text-[#858E8B] text-[11px]">
                              Qty: {it.quantity} × ৳{it.unit_price}
                            </p>
                          </div>
                          <span className="font-bold text-[#252B2A] shrink-0">
                            ৳{(it.quantity * it.unit_price).toFixed(0)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-xs">
                      <div>
                        <span className="text-[#858E8B]">Total:</span>{' '}
                        <span className="font-black text-[#252B2A] text-base">৳{o.total_amount}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => setTrackingModalOrder(o)}
                          className="bg-[#FAF6EE] hover:bg-[#F0F4EB] text-[#566E4E] border border-[#C1C8B3] font-bold px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1.5 transition-colors"
                        >
                          <Truck className="w-3.5 h-3.5" /> Track Order
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRepeatOrder(o.order_number)}
                          className="bg-slate-100 hover:bg-slate-200 text-[#37413F] font-bold px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1.5 transition-colors"
                        >
                          <RotateCcw className="w-3.5 h-3.5" /> Re-Order
                        </button>
                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => setCancelTargetOrder(o)}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1.5 transition-colors"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Cancel Order
                          </button>
                        )}
                        {o.status === 'delivered' && (
                          <button
                            type="button"
                            onClick={() => setRmaOrderNumber(o.order_number)}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-colors"
                          >
                            Request Return
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= 3. MY PROFILE & PASSWORD ================= */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <h2 className="text-base font-black text-[#252B2A] flex items-center gap-2">
              <User className="w-5 h-5 text-[#283487]" /> My Profile Information
            </h2>

            {profileSuccessMsg && (
              <div className="p-3 bg-[#F0F4EB] border border-[#C1C8B3] rounded-lg text-xs text-[#566E4E] font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {profileSuccessMsg}
              </div>
            )}
            {profileErrorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" /> {profileErrorMsg}
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] font-bold outline-none focus:border-[#283487]"
                />
              </div>
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Email Address (Read-only)</label>
                <input
                  type="email"
                  disabled
                  value={user.email}
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2.5 text-[#858E8B] font-medium"
                />
              </div>
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  placeholder="Enter contact phone number"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] font-medium outline-none focus:border-[#283487]"
                />
              </div>
              <button
                type="submit"
                disabled={profileSaving}
                className="w-full bg-[#566E4E] hover:bg-[#465B3F] disabled:opacity-60 text-white font-bold py-2.5 rounded-lg cursor-pointer shadow-2xs transition-colors mt-2"
              >
                {profileSaving ? 'Saving Changes...' : 'Save Profile Changes'}
              </button>
            </form>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-4">
            <h2 className="text-base font-black text-[#252B2A] flex items-center gap-2">
              <Key className="w-5 h-5 text-[#283487]" /> Change Account Password
            </h2>

            {passwordMsg.text && (
              <div
                className={`p-3 rounded-lg text-xs font-bold flex items-center gap-2 border ${
                  passwordMsg.isError
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-[#F0F4EB] text-[#566E4E] border-[#C1C8B3]'
                }`}
              >
                {passwordMsg.isError ? (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                )}
                {passwordMsg.text}
              </div>
            )}

            <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter your existing password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-[#283487]"
                />
              </div>
              <div>
                <label className="block text-[#37413F] font-bold mb-1">New Password</label>
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-[#283487]"
                />
              </div>
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-type new password"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none focus:border-[#283487]"
                />
              </div>
              <button
                type="submit"
                disabled={passwordSaving}
                className="w-full bg-[#283487] hover:bg-[#1e286b] disabled:opacity-60 text-white font-bold py-2.5 rounded-lg cursor-pointer shadow-2xs transition-colors mt-2"
              >
                {passwordSaving ? 'Updating Password...' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= 4. MY ADDRESSES ================= */}
      {activeTab === 'addresses' && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-black text-[#252B2A]">My Addresses ({addresses.length})</h2>
              <p className="text-xs text-[#858E8B]">Manage delivery locations and set your default shipping address</p>
            </div>
            <button
              type="button"
              onClick={() => handleOpenAddressModal()}
              className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
            >
              <Plus className="w-4 h-4" /> Add New Address
            </button>
          </div>

          {addresses.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-2">
              <MapPin className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-[#858E8B]">You have no saved delivery addresses yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {addresses.map((a) => (
                <div
                  key={a.id}
                  className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-2 text-xs flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold uppercase tracking-wider text-[#283487] bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-[10px]">
                        {a.address_type} Address
                      </span>
                      {a.is_default && (
                        <span className="font-bold text-[#566E4E] text-[10px] bg-[#F0F4EB] border border-[#C1C8B3] px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Default
                        </span>
                      )}
                    </div>
                    <h4 className="font-black text-[#252B2A] text-sm pt-1">{a.full_name}</h4>
                    {a.building && (
                      <p className="text-[#5F6967] font-semibold flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#858E8B] shrink-0" /> {a.building}
                      </p>
                    )}
                    <p className="text-[#5F6967] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#858E8B] shrink-0" /> {a.street}
                    </p>
                    <p className="text-[#566E4E] font-bold pl-5">{a.city}, Bangladesh</p>
                    <p className="text-[#858E8B] font-mono pl-5">{a.phone}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 mt-2">
                    {!a.is_default ? (
                      <button
                        type="button"
                        onClick={() => handleSetDefaultAddress(a)}
                        className="text-[#283487] hover:underline font-bold cursor-pointer"
                      >
                        Set as Default
                      </button>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenAddressModal(a)}
                        className="text-[#37413F] hover:text-[#283487] font-bold px-2 py-1 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteAddress(a.id)}
                        className="text-rose-700 hover:text-rose-900 font-bold px-2 py-1 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= 5. MY WISHLIST ================= */}
      {activeTab === 'wishlist' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-black text-[#252B2A]">My Wishlist ({wishlist.length})</h2>
              <p className="text-xs text-[#858E8B]">Products saved in your personal wishlist</p>
            </div>
            {wishlist.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('plp')}
                className="text-xs font-bold text-[#283487] hover:underline cursor-pointer"
              >
                + Browse More Products
              </button>
            )}
          </div>

          {wishlist.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-3">
              <Heart className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-xs text-[#858E8B]">Your wishlist is currently empty.</p>
              <button
                type="button"
                onClick={() => onNavigate('plp')}
                className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
              >
                Discover Fresh Items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {wishlist.map((w) => (
                <div
                  key={w.id}
                  className="bg-[#C1C8B3] p-3.5 rounded-xl border border-[#ADB59E] shadow-2xs space-y-2.5 text-xs flex flex-col justify-between"
                >
                  <div>
                    <div
                      onClick={() => onNavigate('pdp', { slug: w.slug })}
                      className="cursor-pointer bg-white rounded-lg p-2 mb-2"
                    >
                      <img
                        src={w.thumbnail || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300'}
                        alt={w.name}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-square object-contain"
                      />
                    </div>
                    <h4
                      onClick={() => onNavigate('pdp', { slug: w.slug })}
                      className="font-bold text-[#252B2A] line-clamp-1 hover:underline cursor-pointer"
                    >
                      {w.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-black text-[#252B2A]">৳{w.sale_price || w.base_price}</span>
                      {w.sale_price && (
                        <span className="text-[#4F5856] line-through text-[11px]">৳{w.base_price}</span>
                      )}
                    </div>
                  </div>

                  <div className="pt-1 space-y-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          {
                            id: w.product_id,
                            name: w.name,
                            slug: w.slug,
                            sku: 'WISH',
                            sale_price: w.sale_price,
                            base_price: w.base_price,
                            thumbnail: w.thumbnail,
                          },
                          null,
                          1
                        )
                      }
                      className="w-full bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold py-1.5 rounded-lg text-xs cursor-pointer shadow-2xs transition-colors"
                    >
                      Add to Cart
                    </button>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => onNavigate('pdp', { slug: w.slug })}
                        className="bg-white hover:bg-slate-100 text-[#37413F] font-bold py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveWishlistItem(w)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold py-1.5 rounded-lg text-[11px] cursor-pointer transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= 6. MY REVIEWS ================= */}
      {activeTab === 'reviews' && (
        <div className="space-y-4 max-w-4xl">
          <div>
            <h2 className="text-lg font-black text-[#252B2A]">My Reviews ({reviews.length})</h2>
            <p className="text-xs text-[#858E8B]">Manage your product ratings and feedback</p>
          </div>

          {reviews.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center text-xs text-[#858E8B] space-y-2">
              <Star className="w-12 h-12 text-slate-300 mx-auto" />
              <p>You haven&apos;t submitted any product reviews yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((r) => (
                <div key={r.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs text-xs space-y-2.5">
                  {editingReviewId === r.id ? (
                    <form onSubmit={handleSaveReviewEdit} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#252B2A] text-sm">{r.product_name}</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((starVal) => (
                            <button
                              key={starVal}
                              type="button"
                              onClick={() => setReviewEditRating(starVal)}
                              className="cursor-pointer p-0.5"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  starVal <= reviewEditRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                      <input
                        type="text"
                        value={reviewEditTitle}
                        onChange={(e) => setReviewEditTitle(e.target.value)}
                        placeholder="Review headline"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[#252B2A] font-semibold"
                      />
                      <textarea
                        rows={3}
                        required
                        value={reviewEditComment}
                        onChange={(e) => setReviewEditComment(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-[#252B2A]"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingReviewId(null)}
                          className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={reviewSaving}
                          className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold px-4 py-1.5 rounded-lg cursor-pointer"
                        >
                          {reviewSaving ? 'Saving...' : 'Save Review'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex flex-wrap justify-between items-center gap-2">
                        <button
                          type="button"
                          onClick={() => r.product_slug && onNavigate('pdp', { slug: r.product_slug })}
                          className={`font-bold text-sm text-left ${
                            r.product_slug ? 'text-[#283487] hover:underline cursor-pointer' : 'text-[#252B2A]'
                          }`}
                        >
                          {r.product_name}
                        </button>
                        <div className="flex items-center gap-0.5 text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-current' : 'text-slate-200'}`} />
                          ))}
                        </div>
                      </div>
                      {r.title && <h5 className="font-bold text-[#37413F]">{r.title}</h5>}
                      <p className="text-[#5F6967] leading-relaxed">{r.comment}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                        <span className="text-[11px] text-[#858E8B]">{r.created_at?.slice(0, 10)}</span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleStartEditReview(r)}
                            className="text-[#283487] hover:underline font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(r.id)}
                            className="text-rose-700 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= 7. MY COUPONS (AVAILABLE / USED / EXPIRED) ================= */}
      {activeTab === 'coupons' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-[#252B2A]">My Coupons ({coupons.length})</h2>
              <p className="text-xs text-[#858E8B]">View available promo codes, redeemed coupons, and expired offers</p>
            </div>
            <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-lg text-xs font-bold">
              {[
                { id: 'all', label: 'All' },
                { id: 'available', label: 'Available' },
                { id: 'used', label: 'Used' },
                { id: 'expired', label: 'Expired' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCouponFilter(f.id)}
                  className={`px-3 py-1 rounded-md cursor-pointer transition-colors ${
                    couponFilter === f.id
                      ? 'bg-[#566E4E] text-white'
                      : 'text-[#5F6967] hover:bg-[#FAF6EE]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredCoupons.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-2">
              <Tag className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-[#858E8B]">No coupons found in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredCoupons.map((c, idx) => {
                const status = c.status || 'available';
                const isAvail = status === 'available';
                return (
                  <div
                    key={idx}
                    className={`bg-white p-5 rounded-xl border text-xs space-y-3 shadow-2xs ${
                      isAvail ? 'border-slate-200' : 'border-slate-200 opacity-75'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <span className="text-xl font-black text-[#252B2A] block">
                          {c.discount_type === 'percentage' ? `${c.discount_value}% OFF` : `৳${c.discount_value} FLAT`}
                        </span>
                        <p className="text-[#5F6967] text-[11px] mt-0.5">Min spend: ৳{c.min_spend || 0}</p>
                        {c.max_discount && (
                          <p className="text-[#858E8B] text-[11px]">Max discount: ৳{c.max_discount}</p>
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                          status === 'available'
                            ? 'bg-[#F0F4EB] text-[#566E4E] border-[#C1C8B3]'
                            : status === 'used'
                            ? 'bg-slate-100 text-[#283487] border-slate-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {status}
                      </span>
                    </div>

                    {c.end_date && (
                      <p className="text-[11px] text-[#858E8B]">
                        Valid until: {c.end_date.slice(0, 10)}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                      <span className="font-mono font-black text-[#283487] bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                        {c.code}
                      </span>
                      {isAvail && (
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(c.code);
                            setCopiedCoupon(c.code);
                            setTimeout(() => setCopiedCoupon(''), 2000);
                          }}
                          className="text-xs font-bold text-[#566E4E] hover:text-[#465B3F] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedCoupon === c.code ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy Code
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ================= 8. SUPPORT TICKETS ================= */}
      {activeTab === 'tickets' && (
        <div className="space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <div>
              <h2 className="text-lg font-black text-[#252B2A]">Support Tickets ({tickets.length})</h2>
              <p className="text-xs text-[#858E8B]">View submitted requests, track resolution status, and message support</p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewTicketModal(true)}
              className="bg-[#566E4E] hover:bg-[#465B3F] text-white text-xs font-bold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-2xs transition-colors"
            >
              <Plus className="w-4 h-4" /> Open New Ticket
            </button>
          </div>

          {tickets.length === 0 ? (
            <div className="bg-white p-12 rounded-xl border border-slate-200 text-center space-y-2">
              <MessageSquare className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-xs text-[#858E8B]">You haven&apos;t submitted any support tickets yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  onClick={() => {
                    setTicketReplyError('');
                    setSelectedTicket(t);
                  }}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-[#566E4E] transition-colors cursor-pointer space-y-2 text-xs shadow-2xs"
                >
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-[#283487]">#{t.ticket_number}</span>
                      <span className="text-[#858E8B] text-[11px]">
                        Submitted: {t.created_at?.slice(0, 10) || '—'}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                        STATUS_BADGE_MAP[t.status] || 'bg-slate-100 text-[#5F6967] border border-slate-200'
                      }`}
                    >
                      {t.status?.replace('_', ' ')}
                    </span>
                  </div>
                  <h4 className="font-bold text-[#252B2A] text-sm">{t.subject}</h4>
                  <div className="flex items-center justify-between text-[#858E8B] text-[11px]">
                    <span>Category: {t.category}</span>
                    <span className="text-[#283487] font-bold">View Conversation →</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= 9. PRIVACY & DATA RIGHTS ================= */}
      {activeTab === 'privacy' && (
        <div className="max-w-3xl bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-2xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg sm:text-xl font-black text-[#252B2A]">Privacy &amp; Data Rights</h2>
            <p className="text-xs text-[#5F6967] mt-1">
              Review, download, or request removal of your personal account information stored with SuShop.
            </p>
          </div>

          <div className="space-y-5 text-xs">
            {/* A. Download My Personal Data */}
            <div className="p-5 bg-[#FAF6EE]/60 rounded-xl border border-slate-200 space-y-3">
              <h3 className="text-sm font-black text-[#252B2A]">1. Download My Personal Data</h3>
              <p className="text-[#5F6967] leading-relaxed">
                Download a machine-readable JSON archive containing your account profile details, saved delivery addresses, order history, submitted product reviews, and customer support conversations. Only your own account data is included.
              </p>
              {exportStatus.text && (
                <div
                  className={`p-2.5 rounded-lg border text-xs font-semibold ${
                    exportStatus.isError
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-[#F0F4EB] text-[#566E4E] border-[#C1C8B3]'
                  }`}
                >
                  {exportStatus.text}
                </div>
              )}
              <button
                type="button"
                disabled={exportingData}
                onClick={handleDownloadPersonalData}
                className="bg-[#566E4E] hover:bg-[#465B3F] disabled:opacity-60 text-white font-bold px-4 py-2.5 rounded-lg cursor-pointer inline-flex items-center gap-2 transition-colors shadow-2xs"
              >
                <Download className="w-4 h-4" />
                <span>{exportingData ? 'Preparing Archive...' : 'Download My Data'}</span>
              </button>
            </div>

            {/* B. Delete My Account */}
            <div className="p-5 bg-rose-50/50 rounded-xl border border-rose-200 space-y-3">
              <h3 className="text-sm font-black text-rose-900">2. Delete My Account</h3>
              <p className="text-[#5F6967] leading-relaxed">
                Permanently delete your customer account, sign-in credentials, saved delivery addresses, and wishlist items. To comply with legal, tax, and accounting record-retention obligations, completed financial transaction and order records are retained with all personally identifying information removed.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDeleteAcknowledged(false);
                  setDeleteConfirmWord('');
                  setDeleteError('');
                  setDeleteCompletedMsg('');
                  setShowDeleteModal(true);
                }}
                className="bg-rose-700 hover:bg-rose-800 text-white font-bold px-4 py-2.5 rounded-lg cursor-pointer inline-flex items-center gap-2 transition-colors shadow-2xs"
              >
                <Trash2 className="w-4 h-4" />
                <span>Request Account Deletion</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= TWO-STEP ACCOUNT DELETION CONFIRMATION DIALOG ================= */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-rose-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-700" /> Confirm Account Deletion
              </h3>
              {!deletingAccount && !deleteCompletedMsg && (
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="text-[#858E8B] font-bold p-1 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>

            {deleteCompletedMsg ? (
              <div className="p-4 bg-[#F0F4EB] border border-[#C1C8B3] rounded-lg text-[#566E4E] font-semibold leading-relaxed">
                {deleteCompletedMsg}
              </div>
            ) : (
              <form onSubmit={handleConfirmAccountDeletion} className="space-y-3">
                <p className="text-[#5F6967] leading-relaxed">
                  This action permanently deletes your SuShop login access, personal profile, saved addresses, and wishlist. Past financial order records remain retained strictly in anonymized form.
                </p>

                {deleteError && (
                  <div className="p-2.5 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 font-semibold">
                    {deleteError}
                  </div>
                )}

                <label className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={deleteAcknowledged}
                    onChange={(e) => setDeleteAcknowledged(e.target.checked)}
                    className="mt-0.5 accent-rose-700"
                  />
                  <span className="text-[#37413F] font-semibold">
                    I understand my account cannot be recovered after deletion.
                  </span>
                </label>

                <div>
                  <label className="block text-[#37413F] font-bold mb-1">
                    Type <span className="font-mono text-rose-700">DELETE</span> below to confirm:
                  </label>
                  <input
                    type="text"
                    required
                    value={deleteConfirmWord}
                    onChange={(e) => setDeleteConfirmWord(e.target.value)}
                    placeholder="DELETE"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono text-[#252B2A] outline-none focus:border-rose-600"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={deletingAccount}
                    onClick={() => setShowDeleteModal(false)}
                    className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={deletingAccount || !deleteAcknowledged || deleteConfirmWord.trim().toUpperCase() !== 'DELETE'}
                    className="bg-rose-700 hover:bg-rose-800 disabled:opacity-40 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
                  >
                    {deletingAccount ? 'Deleting Account...' : 'Delete Account Permanently'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= CANCEL ORDER CONFIRMATION DIALOG ================= */}
      {cancelTargetOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs border border-slate-200">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-[#252B2A]">Cancel Order #{cancelTargetOrder.order_number}</h3>
              <button
                type="button"
                onClick={() => setCancelTargetOrder(null)}
                className="text-[#858E8B] font-bold p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            <p className="text-[#5F6967] leading-relaxed">
              Are you sure you want to cancel this order (৳{cancelTargetOrder.total_amount}) before dispatch?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={cancellingOrder}
                onClick={() => setCancelTargetOrder(null)}
                className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                Keep Order
              </button>
              <button
                type="button"
                disabled={cancellingOrder}
                onClick={handleCancelOrder}
                className="bg-rose-700 hover:bg-rose-800 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                {cancellingOrder ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= ADDRESS MODAL ================= */}
      {showAddressModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full shadow-2xl space-y-4 my-8 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-[#252B2A] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#566E4E]" />
                {editingAddressId ? 'Edit Delivery Address' : 'Add New Delivery Address'}
              </h3>
              <button type="button" onClick={() => setShowAddressModal(false)} className="text-[#858E8B] font-bold p-1 cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-3">
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Recipient Full Name</label>
                <input
                  type="text"
                  required
                  value={addrFullName}
                  onChange={(e) => setAddrFullName(e.target.value)}
                  placeholder="e.g. Tahmid Rahman"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none font-bold"
                />
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={addrPhone}
                  onChange={(e) => setAddrPhone(e.target.value)}
                  placeholder="e.g. +880 1711-223344"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-[#566E4E]" /> Building / House / Flat
                </label>
                <input
                  type="text"
                  required
                  value={addrBuilding}
                  onChange={(e) => setAddrBuilding(e.target.value)}
                  placeholder="e.g. Flat 4B, Holding 15"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#566E4E]" /> Road / Street / Block
                </label>
                <input
                  type="text"
                  required
                  value={addrStreet}
                  onChange={(e) => setAddrStreet(e.target.value)}
                  placeholder="e.g. Road 12, Block C"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1">City / Delivery Area</label>
                <select
                  value={addrCity}
                  onChange={(e) => setAddrCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-none font-bold text-[#252B2A]"
                >
                  {BANGLADESH_CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="addrDefault"
                  checked={addrIsDefault}
                  onChange={(e) => setAddrIsDefault(e.target.checked)}
                  className="w-4 h-4 accent-[#566E4E] rounded"
                />
                <label htmlFor="addrDefault" className="text-[#5F6967] font-bold">
                  Set as my primary default delivery address
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddressModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-4 py-2 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold px-5 py-2 rounded-lg cursor-pointer shadow-2xs"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= ORDER DETAILS MODAL ================= */}
      {inspectOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-xl p-6 max-w-xl w-full shadow-2xl space-y-4 my-8 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#252B2A]">Order #{inspectOrder.order_number}</h3>
                <span className="text-[#858E8B] text-[11px]">{inspectOrder.date?.slice(0, 10)}</span>
              </div>
              <button type="button" onClick={() => setInspectOrder(null)} className="text-[#858E8B] font-bold p-1 cursor-pointer">✕</button>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
              <div>
                <span className="text-[10px] text-[#858E8B] uppercase font-bold block">Fulfillment Status</span>
                <span className="font-bold text-[#566E4E] uppercase">{inspectOrder.status?.replace('_', ' ')}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-[#858E8B] uppercase font-bold block">Payment Method</span>
                <span className="font-bold text-[#252B2A] uppercase">{inspectOrder.payment_method}</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-[#37413F] block">Ordered Products</span>
              <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg p-2 bg-slate-50/50">
                {inspectOrder.items?.map((it, idx) => (
                  <div key={idx} className="py-2 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-[#37413F]">{it.name}</p>
                      <p className="text-[10px] text-[#858E8B]">Qty: {it.quantity} × ৳{it.unit_price}</p>
                    </div>
                    <span className="font-bold text-[#252B2A]">৳{(it.quantity * it.unit_price).toFixed(0)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-slate-100 font-bold text-sm text-[#37413F]">
              <span>Total:</span>
              <span className="text-[#283487] font-black text-base">৳{inspectOrder.total_amount}</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => { setTrackingModalOrder(inspectOrder); setInspectOrder(null); }}
                className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold px-4 py-2 rounded-lg cursor-pointer"
              >
                Track Courier Delivery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= COURIER TRACKING MODAL ================= */}
      {trackingModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#252B2A]">Live Order Tracking</h3>
                <span className="text-[#858E8B] font-mono text-[11px]">#{trackingModalOrder.order_number}</span>
              </div>
              <button type="button" onClick={() => setTrackingModalOrder(null)} className="text-[#858E8B] font-bold cursor-pointer">✕</button>
            </div>

            <div className="p-4 bg-[#F0F4EB] rounded-lg border border-[#C1C8B3] space-y-1">
              <span className="text-[10px] font-bold text-[#566E4E] uppercase">Courier Carrier</span>
              <p className="font-black text-[#252B2A] text-sm">{trackingModalOrder.courier_name || 'SuShop Express Fleet'}</p>
              <p className="text-[11px] font-mono text-[#566E4E]">
                Tracking Code: {trackingModalOrder.tracking_number || 'Pending Assignment'}
              </p>
            </div>

            <div className="space-y-4 py-2">
              {[
                { label: 'Order Confirmed', done: true, time: 'Immediate' },
                { label: 'Picking & Packaging at Hub', done: !['pending', 'cancelled'].includes(trackingModalOrder.status), time: 'Stage 2' },
                { label: 'Dispatched with Courier Rider', done: ['packed', 'shipped', 'delivered'].includes(trackingModalOrder.status), time: 'Stage 3' },
                { label: 'Delivered at Doorstep', done: trackingModalOrder.status === 'delivered', time: 'Completed' },
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${step.done ? 'bg-[#566E4E]' : 'bg-slate-200 text-[#858E8B]'}`}>
                    ✓
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold ${step.done ? 'text-[#252B2A]' : 'text-[#858E8B]'}`}>{step.label}</p>
                    <span className="text-[10px] text-[#858E8B]">{step.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTrackingModalOrder(null)}
              className="w-full bg-slate-100 hover:bg-slate-200 text-[#37413F] font-bold py-2.5 rounded-lg cursor-pointer"
            >
              Close Tracking
            </button>
          </div>
        </div>
      )}

      {/* ================= OPEN NEW TICKET MODAL ================= */}
      {showNewTicketModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-[#252B2A]">Open Customer Support Ticket</h3>
              <button type="button" onClick={() => setShowNewTicketModal(false)} className="text-[#858E8B] font-bold cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="block text-[#37413F] font-bold mb-1">Issue Category</label>
                <select
                  value={newTicketCategory}
                  onChange={(e) => setNewTicketCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-bold text-[#252B2A]"
                >
                  <option value="Order Inquiry">Order &amp; Delivery Inquiry</option>
                  <option value="Return / Refund">Return &amp; Refund Request</option>
                  <option value="Product Quality">Product Freshness &amp; Quality</option>
                  <option value="Payment Issue">Payment &amp; Billing Issue</option>
                  <option value="General Support">General Support</option>
                </select>
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={newTicketSubject}
                  onChange={(e) => setNewTicketSubject(e.target.value)}
                  placeholder="e.g. Delivery status inquiry"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] font-medium"
                />
              </div>

              <div>
                <label className="block text-[#37413F] font-bold mb-1">Description / Message</label>
                <textarea
                  rows="4"
                  required
                  value={newTicketMessage}
                  onChange={(e) => setNewTicketMessage(e.target.value)}
                  placeholder="Describe your request in detail..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] font-medium"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowNewTicketModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-4 py-2 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold px-5 py-2 rounded-lg cursor-pointer shadow-2xs"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= TICKET CONVERSATION MODAL ================= */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full shadow-2xl space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-black text-[#252B2A]">Ticket #{selectedTicket.ticket_number}</h3>
                <p className="text-[#858E8B] font-bold">{selectedTicket.subject}</p>
              </div>
              <button type="button" onClick={() => setSelectedTicket(null)} className="text-[#858E8B] font-bold cursor-pointer">✕</button>
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto p-2 bg-slate-50 rounded-lg border border-slate-100">
              {selectedTicket.messages?.map((msg, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-lg text-xs ${
                    msg.is_agent ? 'bg-[#F0F4EB] text-[#252B2A] ml-4 border border-[#C1C8B3]' : 'bg-white text-[#5F6967] mr-4 border border-slate-200'
                  }`}
                >
                  <div className="flex justify-between text-[10px] text-[#858E8B] mb-1 font-semibold">
                    <span>{msg.sender}</span>
                    <span>{msg.timestamp?.slice(11, 16)}</span>
                  </div>
                  <p>{msg.message}</p>
                </div>
              ))}
            </div>

            {ticketReplyError && (
              <div className="p-2 bg-rose-50 border border-rose-200 rounded text-rose-700 font-semibold">
                {ticketReplyError}
              </div>
            )}

            {selectedTicket.status === 'closed' ? (
              <p className="text-center text-[#858E8B] py-2 bg-slate-50 rounded-lg border border-slate-200">
                This ticket is marked as closed and no longer accepts replies.
              </p>
            ) : (
              <form onSubmit={handleReplyTicket} className="flex gap-2">
                <input
                  type="text"
                  required
                  value={ticketReply}
                  onChange={(e) => setTicketReply(e.target.value)}
                  placeholder="Type your reply message..."
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-[#252B2A] placeholder:text-[#9AA3A0] font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#566E4E] hover:bg-[#465B3F] text-white font-bold px-4 py-2 rounded-lg cursor-pointer shadow-2xs"
                >
                  Reply
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ================= RMA RETURN MODAL ================= */}
      {rmaOrderNumber && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-2xl space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-black text-[#252B2A]">Request Return</h3>
              <button type="button" onClick={() => setRmaOrderNumber(null)} className="text-[#858E8B] font-bold cursor-pointer">✕</button>
            </div>

            {rmaSuccess ? (
              <div className="p-4 bg-[#F0F4EB] text-[#566E4E] rounded-lg border border-[#C1C8B3] text-center font-bold">
                Return request submitted successfully! Support will review it shortly.
              </div>
            ) : (
              <form onSubmit={handleRequestRMA} className="space-y-3">
                <p className="text-[#5F6967]">
                  Submitting return request for Order <strong>#{rmaOrderNumber}</strong>
                </p>
                <div>
                  <label className="block text-[#37413F] font-bold mb-1">Reason for Return</label>
                  <textarea
                    rows="3"
                    required
                    value={rmaReason}
                    onChange={(e) => setRmaReason(e.target.value)}
                    placeholder="e.g. Received damaged packaging, expired item, or wrong product"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-[#252B2A] placeholder:text-[#9AA3A0] font-medium"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setRmaOrderNumber(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-[#5F6967] font-bold px-4 py-2 rounded-lg cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-rose-700 hover:bg-rose-800 text-white font-bold px-5 py-2 rounded-lg cursor-pointer shadow-2xs"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
