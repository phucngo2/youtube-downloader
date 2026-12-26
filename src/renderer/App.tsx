import { Layout } from "@renderer/components";
import { useStartupUpdates } from "@renderer/modules/settings/hooks";
import { Header } from "@renderer/modules/search-form/components";
import { VideoInfo } from "@renderer/modules/video-info/components";
import "./App.css";

function App(): React.JSX.Element {
  useStartupUpdates();

  return (
    <Layout>
      <Header />
      <VideoInfo />
    </Layout>
  );
}

export default App;
