import { Hero, Nav } from '@/components/site/Hero';
import { Challenge, Demo, Journey, Solution, Trust } from '@/components/site/Story';
import { Close, Package, Plan, Team, Work } from '@/components/site/Offer';
import { Rail } from '@/components/site/Rail';

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Challenge />
      <Solution />
      <Journey />
      <Demo />
      <Trust />
      <Work />
      <Package />
      <Plan />
      <Team />
      <Close />
      <Rail />
    </main>
  );
}
