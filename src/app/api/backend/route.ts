import { NextResponse } from 'next/server';

export async function GET() {
  // Placeholder API route for future Django backend integration
  return NextResponse.json({
    status: 'success',
    message: 'TeraMind Lab API Gateway. Backend connections will route through here.',
    version: '1.0.0',
    endpoints: {
      djangoBackend: 'pending_configuration'
    }
  });
}
