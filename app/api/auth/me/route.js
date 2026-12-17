import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { DUMMY_ADMIN, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function GET(req) {
  try {
    const payload = getAuthUser(req);
    if (!payload) {
      return NextResponse.json({ success: false, message: 'Tidak terotentikasi' }, { status: 401 });
    }

    try {
      const { data: user, error } = await supabase
        .from('user')
        .select('*, customerProfile:customer(*)')
        .eq('id', payload.id)
        .maybeSingle();
      if (error) throw error;

      if (user) {
        return NextResponse.json({
          success: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
            phone: user.phone,
            customerId: user.customerProfile?.id,
            loyaltyPoints: user.customerProfile?.loyaltyPoints || 0,
          },
        });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/auth/me, falling back to dummy session');
    }

    // Fallback using token payload
    const fallbackUser = payload.role === 'ADMIN' ? DUMMY_ADMIN : DUMMY_CUSTOMER;
    return NextResponse.json({
      success: true,
      user: {
        ...fallbackUser,
        id: payload.id || fallbackUser.id,
        email: payload.email || fallbackUser.email,
        role: payload.role || fallbackUser.role,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: true, user: DUMMY_CUSTOMER });
  }
}
