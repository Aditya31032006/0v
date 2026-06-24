import './global.scss'
import LayoutWrapper from '../components/marketplace/LayoutWrapper';

export const metadata = {
  title: "Equity",
  description:"I will be building an on-demand rental marketplace that allows individuals  to list products for rent and earn income from underutilized assets. Consumers can browse nearby products, choose flexible rental durations (hourly, daily, monthly, or yearly), make bookings, and complete payments through the platform, creating a scalable and monetizable rental ecosystem.",
 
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


