import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const uuidv4 = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const isDeviceId = request.cookies.has('deviceIDPartnerShipMicrosite'); // => true
  const response = NextResponse.next();

  if (!isDeviceId) {
    const device_id = uuidv4();
    response.cookies.set('deviceIDPartnerShipMicrosite', device_id);
  }

  if (url.pathname === '/') {
    url.pathname = '/mekari';
    return NextResponse.redirect(url);
  }
}
