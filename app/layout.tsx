export const metadata = {

  title: "Arelia",

  description: "Joyería y accesorios para mujer",

};

export default function RootLayout({

  children,

}: {

  children: React.ReactNode;

}) {

  return (

    <html lang="es">

      <body>{children}</body>

    </html>

  );

}