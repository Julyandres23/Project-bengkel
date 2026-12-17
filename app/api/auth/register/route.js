import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { hashPassword, generateToken } from '@/lib/auth';
import { getStore, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function POST(req) {
  try {
    const { name, email, password, phone } = await req.json();

    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { success: false, message: 'Harap lengkapi semua bidang wajib!' },
        { status: 400 }
      );
    }

    try {
      const { data: existingUser, error: existingUserError } = await supabase
        .from('user')
        .select('id')
        .eq('email', email.toLowerCase().trim())
        .maybeSingle();
      if (existingUserError) throw existingUserError;
      if (existingUser) {
        return NextResponse.json(
          { success: false, message: 'Email sudah terdaftar!' },
          { status: 400 }
        );
      }

      const passwordHash = await hashPassword(password);

      const { data: user, error: userError } = await supabase
        .from('user')
        .insert({
          name,
          email: email.toLowerCase().trim(),
          passwordHash,
          phone,
          role: 'CUSTOMER',
        })
        .select('*')
        .single();
      if (userError) throw userError;

      const { data: customerProfile, error: profileError } = await supabase
        .from('customer')
        .insert({
          userId: user.id,
          phone,
          referralCode: `GARASI-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
        })
        .select('*')
        .single();
      if (profileError) {
        await supabase.from('user').delete().eq('id', user.id);
        throw profileError;
      }

      const token = generateToken({ id: user.id, email: user.email, role: user.role });

      return NextResponse.json({
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar,
          phone: user.phone,
          customerId: customerProfile.id,
        },
      });
    } catch (dbErr) {
      console.warn('DB offline in /api/auth/register, creating demo session');
    }

    // Demo Session Fallback
    const store = getStore();
    const newId = 'usr_' + Date.now();
    const custId = 'cust_' + Date.now();
    const token = generateToken({ id: newId, email, role: 'CUSTOMER' });

    const newCustomer = {
      id: custId,
      userId: newId,
      phone,
      address: 'DKI Jakarta',
      loyaltyPoints: 100,
      referralCode: `GARASI-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      user: {
        id: newId,
        name,
        email,
        role: 'CUSTOMER',
        phone,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      },
      createdAt: new Date().toISOString(),
    };
    store.customers.push(newCustomer);

    return NextResponse.json({
      success: true,
      token,
      user: {
        id: newId,
        name,
        email,
        role: 'CUSTOMER',
        avatar: newCustomer.user.avatar,
        phone,
        customerId: custId,
      },
    });
  } catch (error) {
    console.error('Register Error:', error);
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan pada pendaftaran.' },
      { status: 500 }
    );
  }
}
