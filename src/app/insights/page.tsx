import InsightsListing from '@/components/InsightsListing';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Insights — Architecture, Place & Design — Xtian Architects',
  description:
    'Perspectives on architecture, place, climate, and the built environment from Xtian Architects in Kampala.',
};

export default function InsightsPage() {
  return (
    <main className="flex-1">
      <InsightsListing />
    </main>
  );
}
