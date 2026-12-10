import {z} from "zod";
export const sertifikasiSchema = z.object({
    nama: z.string().min(3, {message: "Nama Wajib diisi dan minimal 3 karakter"}).max(60, {message: "Nama maksimal 60 karakter"}),
    NIS: z.number({error:"NIS Wajib diisi"}).min(10000, {message:"NIS Minimal 5 digit"}).max(99999, {message:"NIS Maksimal 5 digit"}),
    umur: z.number({error:"Umur Wajib diisi"}).min(15, {message:"Umur Minimal 15 tahun"}).max(20, {message:"Umur Maksimal 20 tahun"}),
    jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {error:"Jenis Kelamin Wajib diisi"}),
    bidangSertifikasi: z.enum(["FrontEnd Web Engineering", "BackEnd API Engineering", "UI/UX Product Design"], {error:"Bidang Sertifikasi Wajib diisi"}),
    tools: z.array(z.string()).min(1, {message:"Tools Wajib diisi minimal 1"}),
    persetujuan: z.boolean().refine((accepted) => accepted === true, {message:"Anda harus menyetujui persyaratan"})
});
export type SertifikasiFormData = z.infer<typeof sertifikasiSchema>;

export default sertifikasiSchema;