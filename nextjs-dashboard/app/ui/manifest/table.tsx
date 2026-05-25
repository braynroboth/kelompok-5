'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Diproses: 'bg-blue-100 text-blue-700',
    Dikirim: 'bg-yellow-100 text-yellow-700',
    Sampai: 'bg-green-100 text-green-700',
  };

  return (
    <span
      className={`text-xs px-2 py-1 rounded-full font-semibold ${
        map[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  );
}

export default function ShipmentsTable({
  shipments,
}: {
  shipments: any[];
}) {
  const router = useRouter();

  const [selectedShipment, setSelectedShipment] =
    useState<any>(null);

  async function updateStatus(
    id: number,
    status: string
  ) {
    await fetch(`/api/shipment/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    });

    router.refresh();
  }

  async function deleteShipment(id: number) {
    const confirmDelete = confirm(
      'Yakin ingin menghapus shipment ini?'
    );

    if (!confirmDelete) return;

    await fetch(`/api/shipment/${id}`, {
      method: 'DELETE',
    });

    router.refresh();
  }

  return (
    <>
      {/* MODAL DETAIL */}
      {selectedShipment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            backgroundColor: 'rgba(0,0,0,0.4)',
            backdropFilter: 'blur(3px)',
          }}
        >
          <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Detail Shipment
              </h2>

              <button
                onClick={() => setSelectedShipment(null)}
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <p className="text-xs text-gray-400">
                  No AWB
                </p>

                <p className="font-semibold text-blue-700">
                  {selectedShipment.no_awb}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Status
                </p>

                <StatusBadge
                  status={selectedShipment.status}
                />
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Pengirim
                </p>

                <p className="font-medium">
                  {selectedShipment.pengirim}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Penerima
                </p>

                <p className="font-medium">
                  {selectedShipment.penerima}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Alamat Asal
                </p>

                <p className="font-medium">
                  {selectedShipment.alamat_asal}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Alamat Tujuan
                </p>

                <p className="font-medium">
                  {selectedShipment.alamat_tujuan}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Jenis Barang
                </p>

                <p className="font-medium">
                  {selectedShipment.jenis_barang}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Berat Barang
                </p>

                <p className="font-medium">
                  {selectedShipment.berat_kg} kg
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Layanan
                </p>

                <p className="font-medium">
                  {selectedShipment.layanan}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Tanggal
                </p>

                <p className="font-medium">
                  {selectedShipment.created_at
                    ? new Date(
                        selectedShipment.created_at
                      ).toLocaleDateString('id-ID')
                    : '-'}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setSelectedShipment(null)}
                className="bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-blue-900 text-white text-xs">
            <th className="px-5 py-3 text-left font-semibold">
              No AWB
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Pengirim
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Penerima
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Layanan
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Berat (kg)
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Status
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Update
            </th>

            <th className="px-5 py-3 text-left font-semibold">
              Aksi
            </th>
          </tr>
        </thead>

        <tbody>
          {shipments.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className="text-center py-8 text-gray-400"
              >
                Tidak ada data shipment ditemukan
              </td>
            </tr>
          ) : (
            shipments.map((s: any, i: number) => (
              <tr
                key={s.id ?? i}
                className="border-t border-gray-50 hover:bg-blue-50/40 transition-colors"
              >
                <td className="px-5 py-3 font-semibold text-blue-600 text-xs font-mono">
                  {s.no_awb}
                </td>

                <td className="px-5 py-3 text-gray-700">
                  {s.pengirim}
                </td>

                <td className="px-5 py-3 text-gray-700">
                  {s.penerima}
                </td>

                <td className="px-5 py-3 text-gray-600 text-xs">
                  {s.layanan}
                </td>

                <td className="px-5 py-3 text-gray-600 text-xs">
                  {s.berat_kg}
                </td>

                <td className="px-5 py-3">
                  <StatusBadge status={s.status} />
                </td>

                <td className="px-5 py-3">
                  <select
                    defaultValue={s.status}
                    onChange={(e) =>
                      updateStatus(
                        s.id,
                        e.target.value
                      )
                    }
                    className="border rounded-lg px-2 py-1 text-xs"
                  >
                    <option value="Diproses">
                      Diproses
                    </option>

                    <option value="Dikirim">
                      Dikirim
                    </option>

                    <option value="Sampai">
                      Sampai
                    </option>
                  </select>
                </td>

                <td className="px-5 py-3 flex gap-2">
                  <button
                    onClick={() =>
                      setSelectedShipment(s)
                    }
                    className="bg-blue-900 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-blue-800 transition-colors"
                  >
                    Detail
                  </button>

                  <button
                    onClick={() =>
                      deleteShipment(s.id)
                    }
                    className="bg-red-500 text-white px-3 py-1 rounded text-xs font-semibold hover:bg-red-600 transition-colors"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}