import {useState} from 'react';
import {useForm, useWatch} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import sertifikasiSchema, {type SertifikasiFormData} from './sertifikasiSchema';
export default function SertifikasiForm() {
    const [submittedData, setSubmittedData] = useState<SertifikasiFormData | null>(null);
    const {
    register,
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SertifikasiFormData>({
    mode: "onChange",
    resolver: zodResolver(sertifikasiSchema),
    
  });
  function onSubmit(data: SertifikasiFormData) {
    console.log("Data Submitted:", data);
    setSubmittedData(data);
  }
    const bidangSertifikasi = useWatch({ control, name: "bidangSertifikasi" }); 
    return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-gray-200 bg-card p-4 text-left shadow-md">
      <h2 className="mb-3 text-lg font-semibold">Form Pendaftaran</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div className="space-y-1">
          <label className="block text-sm font-medium">Nama Lengkap:</label>
          <input
            {...register("nama")}
            type="text"
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Masukkan nama"
          />
          {errors.nama && (
            <p className="text-sm text-red-600">{errors.nama.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium">NIS:</label>
          <input
            {...register("NIS", { valueAsNumber: true })}
            type="number"
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Masukkan NIS"
          />
          {errors.NIS && (
            <p className="text-sm text-red-600">{errors.NIS.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium">Umur:</label>
          <input
            type="number"
            {...register("umur", { valueAsNumber: true })}
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Masukkan umur"
          />
          {errors.umur && (
            <p className="text-sm text-red-600">{errors.umur.message}</p>
          )}
        </div>
        <div className="space-y-1">
            <label className="block text-sm font-medium">Jenis Kelamin:</label>
            <select
              {...register("jenisKelamin")}
              className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value=""> -- Pilih Jenis Kelamin --</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
            {errors.jenisKelamin && (
              <p className="text-sm text-red-600">
                {errors.jenisKelamin.message}
              </p>
            )}
          </div>

        <div className="space-y-1">
          <label className="block text-sm font-medium">Bidang Sertifikasi:</label>
          <select
            {...register("bidangSertifikasi")}
            className="w-full rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value=""> -- Pilih Bidang Ujian --</option>
            <option value="frontend">FrontEnd Web Engineering</option>
            <option value="backend">BackEnd API Engineering</option>
            <option value="ui/ux">UI/UX Product Design</option>
          </select>
          {errors.bidangSertifikasi && (
            <p className="text-sm text-red-600">
              {errors.bidangSertifikasi.message}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <label className="block text-sm font-black">Tools yang Dikuasai:</label>
          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-2 text-sm">
              <input {...register("tools")} type="checkbox" value="vscode" />
              VS Code
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input {...register("tools")} type="checkbox" value="figma" />
              Figma
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                {...register("tools")}
                type="checkbox"
                value="git/github"
              />
              GitHub
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input {...register("tools")} type="checkbox" value="postman" />
              Postman
            </label>
            
          </div>
          {errors.tools && (
            <p className="text-sm text-red-600">{errors.tools.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <div className="flex gap-4 pt-1">
            <label className="flex items-center gap-2 text-sm">
              <input {...register("persetujuan")} type="checkbox" />
              Saya Menyetujui tata tertib ujian sertifikasi IT
            </label>
          </div>
          {errors.persetujuan && (
            <p className="text-sm text-red-600">{errors.persetujuan.message}</p>
          )}
        </div>

        <p
          className={`text-sm font-medium ${
            isValid ? "text-green-600" : "text-red-600"
          }`}
        >
          {isValid
            ? "✓ Siap dikirim karena inputan valid"
            : "✕ Belum siap dikirim karena ada inputan yang belum valid"}
        </p>

        {bidangSertifikasi && <p>Bidang Sertifikasi dipilih: {bidangSertifikasi}</p>}

        <button
          type="submit"
          disabled={!isValid}
          className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-20"
        >
          Kirim Pendaftaran
        </button>
      </form>

      {submittedData && (
        <section
          className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4"
          aria-live="polite"
        >
          <h3 className="mb-2 font-semibold text-green-800">
            Pendaftaran Berhasil
          </h3>
          <dl className="space-y-1 text-sm text-gray-700">
            <div>
              <dt className="inline font-medium">Nama: </dt>
              <dd className="inline">{submittedData.nama}</dd>
            </div>
            <div>
              <dt className="inline font-medium">NIS: </dt>
              <dd className="inline">{submittedData.NIS}</dd>
            </div>

            <div>
              <dt className="inline font-medium">Umur: </dt>
              <dd className="inline">{submittedData.umur}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Bidang Sertifikasi: </dt>
              <dd className="inline">{submittedData.bidangSertifikasi}</dd>
            </div>
            <div>
              <dt className="inline font-medium">Tools: </dt>
              <dd className="inline">{submittedData.tools.join(", ")}</dd>
            </div>
          </dl>
        </section>
      )}
    </div>
  );
}

