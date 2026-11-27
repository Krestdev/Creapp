'use client';
import React from 'react'
import Login from './login'
import { Copyright } from 'lucide-react'
import useAuthGuard from '@/hooks/useAuthGuard'
import Link from 'next/link';
import MaintenanceBanner from '@/components/maintenance-banner';

function Page() {
  useAuthGuard({requireAuth: false})
  return (
    <React.Fragment>
        <MaintenanceBanner />
        {/* 80px = bandeau 40 + pied 40 */}
        <div className='min-h-[calc(100vh-80px)] grid place-items-center py-10'>
        <div className='max-w-md w-full px-7 py-10 flex flex-col items-center gap-10'>
            <div className='flex flex-col justify-center items-center gap-5'>
                <img src="/logo-icon.svg" alt="logo" className='h-16 w-auto'/>
                <h1 className='text-center'>{"Connexion"}</h1>
            </div>
            <Login/>
        </div>
        </div>
        <div className='border-t border-gray-200 w-full h-10 inline-flex items-center justify-center gap-3 text-gray-600 text-sm'><span>{"CREAPP."}</span><span className='inline-flex items-center gap-1'><Copyright className='text-gray-600' size={14}/> 2025 <Link href={"https://krestdev.com/"}>{"KrestDev"}</Link></span></div>
    </React.Fragment>
  )
}

export default Page