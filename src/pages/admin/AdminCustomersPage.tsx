import { useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CustomerContactActions } from '@/components/admin/CustomerContactActions';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export function AdminCustomersPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');

  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  const { data: customers = [] } = useQuery({
    queryKey: ['admin-customers'],
    queryFn: async () => {
      if (!supabase) return [];
      const { data } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false });
      return data ?? [];
    },
  });

  const addCustomer = useMutation({
    mutationFn: async () => {
      if (!supabase) throw new Error('Connection unavailable');
      const { error } = await supabase.from('customers').insert({
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim() || null,
        country: country.trim() || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      setFullName('');
      setEmail('');
      setPhone('');
      setCountry('');
      qc.invalidateQueries({ queryKey: ['admin-customers'] });
    },
  });

  const saveNotes = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase
        .from('customers')
        .update({ internal_notes: noteText.trim() || null })
        .eq('id', id);
    },
    onSuccess: () => {
      setEditingNoteId(null);
      qc.invalidateQueries({ queryKey: ['admin-customers'] });
    },
  });

  const deleteCustomer = useMutation({
    mutationFn: async (id: string) => {
      if (!supabase) return;
      await supabase.from('customers').delete().eq('id', id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-customers'] }),
  });

  const filtered = customers.filter((c) =>
    `${c.full_name} ${c.email} ${c.phone || ''} ${c.country || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    addCustomer.mutate();
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Customers &amp; Bookings</p>
        <h1 className="editorial-heading-md text-forest-950">Customers</h1>
        <p className="text-sm text-charcoal-500 mt-1">
          Contact any customer directly via WhatsApp, Phone Call, or Email in 1 click, add private staff notes, or create a custom proposal.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Add Customer</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div className="space-y-1.5">
              <Label>Full Name</Label>
              <Input required value={fullName} onChange={(e) => setFullName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Email</Label>
              <Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Phone / WhatsApp</Label>
              <Input placeholder="+255 / +44 / +1..." value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Country</Label>
              <Input value={country} onChange={(e) => setCountry(e.target.value)} />
            </div>
            <Button type="submit" variant="primary" disabled={!isSupabaseConfigured || addCustomer.isPending}>
              <Plus className="h-4 w-4" />
              Add Customer
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CardTitle className="text-xl">All Customers ({filtered.length})</CardTitle>
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone, country..."
            className="max-w-xs"
          />
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <p className="text-sm text-charcoal-500">
              No customers yet. Customers are added automatically whenever someone submits a quote request or booking.
            </p>
          ) : (
            <div className="divide-y divide-ivory-200">
              {filtered.map((c) => {
                const isEditingNote = editingNoteId === c.id;
                return (
                  <div key={c.id} className="py-4 space-y-3">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-0.5">
                        <p className="font-semibold text-forest-950 text-base">
                          {c.full_name}{' '}
                          {c.country && (
                            <span className="text-xs font-normal text-charcoal-400">· {c.country}</span>
                          )}
                        </p>
                        <p className="text-xs text-charcoal-600">
                          {c.email} {c.phone ? `· ${c.phone}` : ''}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <CustomerContactActions
                          customerId={c.id}
                          fullName={c.full_name}
                          email={c.email}
                          phone={c.phone}
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Edit staff notes"
                          onClick={() => {
                            setEditingNoteId(c.id);
                            setNoteText(c.internal_notes || '');
                          }}
                        >
                          <Pencil className="h-4 w-4 text-charcoal-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          title="Delete customer"
                          onClick={() => deleteCustomer.mutate(c.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </div>

                    {isEditingNote ? (
                      <div className="bg-ivory-100 p-3 space-y-2">
                        <Textarea
                          rows={2}
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                          placeholder="Private team notes (e.g. prefers luxury camps, vegetarian, honeymoon)..."
                          className="text-xs"
                        />
                        <div className="flex gap-2">
                          <Button size="sm" variant="primary" onClick={() => saveNotes.mutate(c.id)}>
                            <Check className="h-3.5 w-3.5" /> Save Note
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => setEditingNoteId(null)}>
                            <X className="h-3.5 w-3.5" /> Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      c.internal_notes && (
                        <p className="text-xs text-charcoal-500 bg-ivory-100/70 px-3 py-2 border-l-2 border-gold-400">
                          <strong>Team Note:</strong> {c.internal_notes}
                        </p>
                      )
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
