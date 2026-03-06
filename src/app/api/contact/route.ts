import { NextRequest, NextResponse } from 'next/server';

// Simulated contact submissions storage
const contactSubmissions: {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'contacted' | 'closed';
}[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, company, email, phone, service, message } = body;

    // Validate required fields
    if (!name || !company || !email || !service || !message) {
      return NextResponse.json(
        { error: 'Todos los campos obligatorios deben ser completados' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'El formato del correo electrónico no es válido' },
        { status: 400 }
      );
    }

    // Create new submission
    const newSubmission = {
      id: `SUB-${Date.now()}`,
      name,
      company,
      email,
      phone: phone || '',
      service,
      message,
      createdAt: new Date().toISOString(),
      status: 'pending' as const,
    };

    contactSubmissions.push(newSubmission);

    // Simulate email notification (in production, integrate with email service)
    console.log('New contact submission:', newSubmission);

    return NextResponse.json({
      success: true,
      message: 'Mensaje enviado exitosamente',
      submissionId: newSubmission.id,
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function GET() {
  // Return all submissions (for admin purposes)
  return NextResponse.json({
    submissions: contactSubmissions,
    total: contactSubmissions.length,
  });
}
