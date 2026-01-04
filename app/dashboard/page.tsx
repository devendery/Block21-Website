import type { Metadata } from 'next'; 
import ICODashboardInteractive from './components/ICODashboardInteractive'; 
 
export const metadata: Metadata = {
  title: 'Initial Investor Distribution - Block21', 
  description: 'Participate in the Block21 initial distribution. Exclusive access for initial investors.', 
}; 
 
export default function ICODashboardPage() { 
  return ( 
    <> 
      <div className="min-h-screen bg-transparent">
        <main className="pt-24 pb-16 px-4"> 
            <div className="container mx-auto max-w-7xl"> 
            <ICODashboardInteractive /> 
            </div> 
        </main> 
      </div>
    </> 
  ); 
} 
