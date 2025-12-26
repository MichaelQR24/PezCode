export default function cloudinaryLoader({
    src,
    width,
    quality,
}: {
    src: string;
    width: number;
    quality?: number;
}) {
    // Si la imagen es local (empieza con /) o es una URL completa, no usar Cloudinary
    if (src.startsWith('/') || src.startsWith('http') || src.startsWith('data:')) {
        return src;
    }

    const params = ['f_auto', 'c_limit', `w_${width}`, `q_${quality || 'auto'}`];
    return `https://res.cloudinary.com/duzblxx5e/image/upload/${params.join(',')}/${src}`;
}
