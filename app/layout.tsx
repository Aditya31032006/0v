import './global.scss'
import LayoutWrapper from '../components/marketplace/LayoutWrapper';

export const metadata = {
  title: "KSV Portal",
  description: "KSV Procurement Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>   
  );
}
