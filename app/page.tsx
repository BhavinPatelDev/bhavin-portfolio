import Background from '@/components/Background';
import Bubble from '@/components/Bubble';
import Chat from '@/components/Chat';
import Header from '@/components/Header';
import Robot from '@/components/Robot';
import Sections from '@/components/Sections';
import { StoryProvider } from '@/components/Story';
import TabBar from '@/components/TabBar';

export default function Page() {
  return (
    <StoryProvider>
      <Background />
      <Header />
      <Sections />
      <TabBar />
      <Robot />
      <Bubble />
      <Chat />
    </StoryProvider>
  );
}
