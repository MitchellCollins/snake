export const metadata = {
  title: "Snake",
  description: "Recreation of the snake game.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
