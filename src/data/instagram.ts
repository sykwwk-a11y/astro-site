/**
 * Instagramの厳選投稿。
 *
 * 差し替え手順:
 * 1. 画像を public/images/instagram/ に置く（jpg / png / webp / svg）
 * 2. 下の image をそのファイル名に書き換える（例: /images/instagram/01.jpg）
 * 3. href をその投稿のURL、alt を画像の説明に書き換える
 *
 * 表示は先頭4件まで。並び順はこの配列の順。
 */
export const instagramProfileUrl = 'https://www.instagram.com/essence_design_office/';

export const instagramPosts = [
  {
    image: '/images/instagram/01.webp',
    href: 'https://www.instagram.com/p/DfV9C3ykueL/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    alt: '広報は漢方だと訴求する画像',
  },
  {
    image: '/images/instagram/02.webp',
    href: 'https://www.instagram.com/p/DgjSNhwSjag/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    alt: '11月の思い出を詰め込んだ手書きイラスト',
  },
  {
    image: '/images/instagram/03-kawasaki.jpg',
    href: 'https://www.instagram.com/reel/DeWVuZLSrg-/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    alt: '川崎みなと祭りのレポート動画サムネイル',
  },
  {
    image: '/images/instagram/04.webp',
    href: 'https://www.instagram.com/p/DgZa4qDkruN/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    alt: 'マンションのグラフィックデザイン',
  },
];
