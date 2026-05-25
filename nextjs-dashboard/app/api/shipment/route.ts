import { NextResponse } from 'next/server';
import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, {
  ssl: 'require',
});

// ======================================
// CREATE SHIPMENT
// ======================================

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const noAwb = `AWB${Date.now()}`;

    await sql`
      INSERT INTO shipments (
        no_awb,
        pengirim,
        penerima,
        alamat_asal,
        alamat_tujuan,
        jenis_barang,
        berat_kg,
        layanan,
        status
      )
      VALUES (
        ${noAwb},
        ${body.pengirim},
        ${body.penerima},
        ${body.alamatAsal},
        ${body.alamatTujuan},
        ${body.jenisBarang},
        ${Number(body.berat)},
        ${body.layanan},
        'Diproses'
      )
    `;

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}