import { dmSans, inter, poppins } from "./theme/font";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${poppins.variable} ${inter.variable}`}
    >
      <body style={{ margin: 0 }}>
        <main>{children}</main>
      </body>
    </html>
  );
}
